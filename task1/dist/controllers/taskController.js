import Task from "../models/task.js";
export const createTask = async (req, res) => {
    try {
        const { title, description, duedate, status } = req.body;
        const task = await Task.create({ title, description, duedate, status });
        res.status(201).json(task);
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
};
export const getAllTasks = async (req, res) => {
    try {
        const tasks = await Task.findAll();
        res.status(200).json(tasks);
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
};
export const getTaskById = async (req, res) => {
    try {
        const { id } = req.params;
        if (!id || Array.isArray(id)) {
            return res.status(400).json({ error: "Invalid task ID" });
        }
        const task = await Task.findByPk(id);
        if (!task) {
            return res.status(404).json({ error: "Task not found" });
        }
        res.status(200).json(task);
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
};
export const updateTask = async (req, res) => {
    try {
        const { id } = req.params;
        if (!id || Array.isArray(id)) {
            return res.status(400).json({ error: "Invalid task ID" });
        }
        const { title, description, duedate, status } = req.body;
        const task = await Task.findByPk(id);
        if (!task) {
            return res.status(404).json({ error: "Task not found" });
        }
        await task.update({ title, description, duedate, status });
        res.status(200).json(task);
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
};
export const deleteTask = async (req, res) => {
    try {
        const { id } = req.params;
        if (!id || Array.isArray(id)) {
            return res.status(400).json({ error: "Invalid task ID" });
        }
        const task = await Task.findByPk(id);
        if (!task) {
            return res.status(404).json({ error: "Task not found" });
        }
        await task.destroy();
        res.status(200).json({ message: "Task deleted successfully" });
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
};
//# sourceMappingURL=taskController.js.map