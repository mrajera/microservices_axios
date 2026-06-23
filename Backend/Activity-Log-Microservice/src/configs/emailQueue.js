import { Queue } from "bullmq";
import { connection } from "../../../redis.config.js";

export const emailQueue = new Queue(
    "email-notifications",
    {
        connection
    }
);