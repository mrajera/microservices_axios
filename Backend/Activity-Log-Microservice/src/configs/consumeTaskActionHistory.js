import TaskAction from "../../../models/TaskAction.js";
import { emailQueue } from "./emailQueue.js";
import { getChannel } from "./rabbitMQ.config.js";

const MAX_RETRIES = 3;

export async function startConsumer(queueName) {

    try {
        const channel = getChannel();

        await channel.prefetch(1);

        console.log(
            `[*] Waiting for messages in ${queueName}`
        );

        channel.consume(
            queueName,
            async (msg) => {

                if (!msg) return;

                try {

                    const content = JSON.parse(
                        msg.content.toString()
                    );

                    console.log(
                        "[x] Received:",
                        content
                    );

                    await TaskAction.create({
                        userId: content.userId,
                        taskAction:content.action.toLowerCase(),
                            //content.action.toLowerCase() //removing this logic to cause an error to see if the message goes to RQ and permanently to DLQ
                            //content.action, //keeping this as it is to avoid error and see successful flow
                        metadata: content.data
                    });

                    await emailQueue.add(
                        "send-email",
                        {
                            to: "john@example.com",
                            subject: "Task Action",
                            text: `Task ${content.action}ed by ${content.userId}`,
                        },
                        {
                            attempts: 3,
                            backoff: {
                                type: "exponential",
                                delay: 5000,
                            },
                        }
                    );

                    console.log(
                        "Processed Successfully"
                    );

                    channel.ack(msg);

                } catch (error) {
                    console.log("Processing error:", error);

                    const xDeath =
                        msg.properties.headers["x-death"] || [];

                    const mainQueueDeath =
                        xDeath.find(
                            entry =>
                                entry.queue === "Task-Action-History" &&
                                entry.reason === "rejected"
                        );

                    const retryCount =
                        mainQueueDeath?.count || 0;
                    console.log("Inside startConsumer", 'retryCount', retryCount )

                    if (retryCount >= MAX_RETRIES) {
                        console.log("Inside Exhaust Retry Count")

                        channel.publish(
                            "task-action-dlx",
                            "dlq",
                            msg.content,
                            {
                                persistent: true,

                                headers: {
                                    ...msg.properties.headers,

                                    failureReason: error.message,

                                    failureName: error.name,

                                    failedAt: new Date().toISOString()
                                }
                            }
                        );

                        channel.ack(msg);

                        return;
                    }

                    channel.nack(msg, false, false);
                }

            },
            {
                noAck: false
            }
        );

    } catch (error) {
        console.error("Consumer error:", error);
    }
}