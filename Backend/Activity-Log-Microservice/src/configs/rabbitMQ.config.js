import amqp from "amqplib";

const RABBITMQ_URL = "amqp://localhost:5672/";

let channel;

export async function connectRabbitMQ() {
    try {
        const connection = await amqp.connect(RABBITMQ_URL);

        channel = await connection.createChannel();

        await channel.assertExchange(
            "task-action-main-exchange",
            "direct",
            { durable: true }
        );

        await channel.assertExchange(
            "task-action-retry-exchange",
            "direct",
            { durable: true }
        );

        await channel.assertExchange(
            "task-action-dlx",
            "direct",
            { durable: true }
        );

        await channel.assertQueue(
            "Task-Action-History",
            {
                durable: true,

                deadLetterExchange:
                    "task-action-retry-exchange",

                deadLetterRoutingKey:
                    "retry"
            }
        );

        await channel.assertQueue(
            "Task-Action-History-Retry",
            {
                durable: true,

                messageTtl: 30000,

                deadLetterExchange:
                    "task-action-main-exchange",

                deadLetterRoutingKey:
                    "main"
            }
        );

        await channel.assertQueue(
            "Task-Action-History-DLQ",
            {
                durable: true
            }
        );

        await channel.bindQueue(
            "Task-Action-History",
            "task-action-main-exchange",
            "main"
        );

        await channel.bindQueue(
            "Task-Action-History-Retry",
            "task-action-retry-exchange",
            "retry"
        );

        await channel.bindQueue(
            "Task-Action-History-DLQ",
            "task-action-dlx",
            "dlq"
        );

        return { connection, channel };

    } catch (error) {
        console.error(error);
        throw error;
    }
}

export function getChannel() {
    return channel;
}