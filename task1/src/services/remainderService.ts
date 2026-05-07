import cron from "node-cron";
import { Op } from "sequelize";
import Task from "../models/task.js";
import { getIO } from "../sockets/reminderSocket.js";
import logger from "../logger/logger.js";

export const startReminderScheduler = (): void => {
    cron.schedule("* * * * *", async () => {
        logger.info("Checking for due tasks...");

        try {
            const now = new Date();
            const in30Minutes = new Date(now.getTime() + 30 * 60 * 1000);

            const dueTasks = await Task.findAll({
                where: {
                    duedate: {
                        [Op.between]: [now, in30Minutes],
                    },
                    status: "pending",
                },
            });

            if (dueTasks.length === 0) {
                logger.info("No upcoming tasks.");
                return;
            }

            const io = getIO();

            dueTasks.forEach((task) => {
                logger.info(`Reminder: Task "${task.title}" is due soon!`);
                io.emit("task-reminder", {
                    id: task.id,
                    title: task.title,
                    description: task.description,
                    duedate: task.duedate,
                    status: task.status,
                    message: `Reminder: "${task.title}" is due in 30 minutes!`,
                });
            });
        } catch (error) {
            logger.error(`Scheduler error: ${(error as Error).message}`);
        }
    });

    logger.info("Reminder scheduler started.");
};
