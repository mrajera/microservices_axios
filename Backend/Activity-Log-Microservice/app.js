import express from "express";
import dotenv from "dotenv"
import { startConsumer } from "./src/configs/consumeTaskActionHistory.js";
import { connectRabbitMQ } from "./src/configs/rabbitMQ.config.js";

dotenv.config()

const app = express();

app.use(express.json());

await connectRabbitMQ();

await startConsumer('Task-Action-History');

app.listen(process.env.PORT, () => {
    console.log(`Activity-Log-Microservice Listening on ${process.env.PORT}`)
})