import Task from "../../models/Task.js";
import { getChannel, initRabbitMQ } from "../configs/rabbitMQ.config.js";

const QUEUE_NAME = "Task-Action-History"
const MAX_RETRIES = 3;

const delay = (ms) => {
    return new Promise(resolve => setTimeout(resolve, ms));
};

const broadcastTaskEventWithRetry = async (
    action,
    userId,
    data
) => {
    const message = {
        action,
        userId,
        data
    };

    for (let attempt = 1; attempt <= MAX_RETRIES; attempt++) {

        try {
            await initRabbitMQ();
            const channel = getChannel();

            if (!channel) {
                throw new Error(
                    "RabbitMQ channel unavailable"
                );
            }

            // channel.sendToQueue(
            //     QUEUE_NAME,
            //     Buffer.from(
            //         JSON.stringify(message)
            //     ),
            //     {
            //         persistent: true
            //     }
            // );

            channel.publish(
                "task-action-main-exchange",
                "main",
                Buffer.from(JSON.stringify(message)),
                {
                    persistent: true
                }
            );

            console.log(
                `[RabbitMQ] Broadcasted event: ${action}`
            );

            return;

        } catch (error) {

            console.error(
                `[RabbitMQ] Attempt ${attempt} failed`,
                error.message
            );

            if (attempt === MAX_RETRIES) {

                // throw new Error(
                //     `Failed to publish event after ${MAX_RETRIES} attempts`
                // );
                console.log(`[RabbitMQ] Attempt exhausted`, error.message)
                return;
            }

            const backoff =
                Math.pow(2*2, attempt) * 1000;

            console.log(
                `Retrying in ${backoff} ms...`
            );

            await delay(backoff);
        }
    }
};

/**
 * Service: Create a new task
 */
export const createTaskService = async (taskData) => {

    const {
        userId,
        taskTitle,
        taskDescription,
    } = taskData;

    const createdTask = await Task.create({
        userId,
        taskTitle,
        taskDescription,
    });
    await broadcastTaskEventWithRetry(
        "CREATE",
        userId,
        createdTask.toJSON()
    );

    return {userId, createdTask: createdTask.toJSON()};
};

export const updateTaskService = async (taskData) => {

    const {
        taskId,
        userId,
        taskTitle,
        taskDescription,
    } = taskData;

    const task = await Task.findByPk(taskId);

    if (!task) {
        throw new Error("Task not found");
    }

    // const oldValues = task.toJSON();

    await task.update({
        taskTitle:
            taskTitle ?? task.taskTitle,

        taskDescription:
            taskDescription ??
            task.taskDescription,
    });


    await broadcastTaskEventWithRetry(
        "update",
         userId, 
         task.toJSON()
    );

    return task;
};

export const deleteTaskService = async (taskData) => {

    console.log('taskData.taskId', taskData.taskId)
    const task = await Task.findByPk(taskData.taskId);

    if (!task) {
        throw new Error("Task not found");
    }

    const deletedTask = task.toJSON();

    await task.destroy();

    await broadcastTaskEventWithRetry(
        "delete",
        taskData.userId, 
        deletedTask
    );

    return {
        success: true
    };
};