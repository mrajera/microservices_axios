import { Worker } from "bullmq";
import { connection } from "./redis.config.js";

export const emailNotificationWorker = new Worker(
    "email-notifications",

    async (job) => {
        console.log("Received job:");
        console.log(job.data);

        // Send email Logic Will Come Here
    },

    {
        connection
    }
);

emailNotificationWorker.on("ready", () => {
    console.log("Worker is ready");
});

emailNotificationWorker.on("completed", (job) => {
    console.log(`Job ${job.id} completed`);
});

emailNotificationWorker.on("failed", (job, err) => {
    console.error(`Job ${job?.id} failed:`, err);
});

emailNotificationWorker.on("error", (err) => {
    console.error("emailNotificationWorker error:", err);
});

emailNotificationWorker.on("closing", () => {
    console.log("emailNotificationWorker shutting down");
});