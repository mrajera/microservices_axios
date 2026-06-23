import express from "express";
import dotenv from "dotenv"
import { initRabbitMQ } from "./configs/rabbitMQ.config.js";
import router from "./src/task.routes.js";
import { decryptMiddleware } from "./src/decrypt.middleware.js";

dotenv.config()

const app = express();

app.use(express.json());
app.use(decryptMiddleware)


app.use('/task', router)

// await initRabbitMQ()

app.listen(process.env.PORT, () => {
    console.log(`Task-Microservice Listening on ${process.env.PORT}`)
})