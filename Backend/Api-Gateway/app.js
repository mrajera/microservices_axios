import express from "express";
import cors from "cors";
import dotenv from "dotenv"
import { authProxy } from "./src/proxies/auth.proxy.js";
import { taskProxy } from "./src/proxies/task.proxy.js";

dotenv.config()

console.log("Inside app.js of the Api-Gateway")

const app = express();

app.use(
  cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE"],
  })
);
app.use(express.json());

app.use("/auth", authProxy);
app.use("/task", taskProxy);

app.listen(process.env.PORT, () => {
    console.log(`API Gateway Listening on ${process.env.PORT}`)
})