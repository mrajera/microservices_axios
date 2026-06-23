import { Router } from "express";
import { createTask, deleteTask, updateTask } from "./task.contoller.js";

const router = Router();

router.post("/create", createTask);
router.post("/update", updateTask);
router.post("/delete", deleteTask);

export default router;