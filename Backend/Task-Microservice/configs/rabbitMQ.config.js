import amqp from "amqplib"
import dotenv from "dotenv"

dotenv.config()

const RABBITMQ_URL = 'amqp://localhost:5672/'; // Change to your RabbitMQ cloud/server URL if needed

let channel

export async function initRabbitMQ() {
    try {
        const connection = await amqp.connect(RABBITMQ_URL);
        channel = await connection.createChannel();
        return { connection, channel };
    } catch (error) {
        console.error("Failed to connect to RabbitMQ:", error);
        throw error;
    }
}

export function getChannel() {
    return channel;
}
