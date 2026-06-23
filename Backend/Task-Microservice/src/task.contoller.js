import { createTaskService, deleteTaskService, updateTaskService } from "./task.services.js";

export const createTask = async (req, res) => {
    try {
        console.log('req.body', req.body)
        const taskData = req.body; // e.g., { userId ,title, description }

        const newTask = await createTaskService(taskData);
        
        return res.status(201).json({
            success: true,
            message: "Task created successfully",
            data: newTask
        });
    } catch (error) {
        console.log(error)
        return res.status(500).json({
            success: false,
            message: error.message || "Failed to create task"
        });
    }
};

export const updateTask = async (req, res) => {
    try {
        console.log("Inside Controller updateTask", req.body)
        const taskData = req.body; // e.g., { taskId, status, title }
        const updatedTask = await updateTaskService(taskData);
        
        return res.status(200).json({
            success: true,
            message: "Task updated successfully",
            data: updatedTask
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message || "Failed to update task"
        });
    }
};

export const deleteTask = async (req, res) => {
    try {
        console.log(req.body)
        const taskData = req.body;

        const result = await deleteTaskService(taskData);
        
        return res.status(200).json({
            success: true,
            message: "Task deleted successfully",
            data: result
        });
    } catch (error) {
        console.log(error)
        return res.status(500).json({
            success: false,
            message: error.message || "Failed to delete task"
        });
    }
};