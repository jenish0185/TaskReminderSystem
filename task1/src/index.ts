import express from "express";
import { createServer } from "http";
import sequelize from "./config/database.js";
import taskRoutes from "./routes/taskRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import swaggerUi from "swagger-ui-express";
import swaggerSpec from "./docs/swagger.js";
import { initSocket } from "./sockets/reminderSocket.js";
import { startReminderScheduler } from "./services/remainderService.js";
import logger from "./logger/logger.js";
import passport from "./config/passport.js";

const app = express();
const server = createServer(app);
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(passport.initialize());

app.use("/auth", authRoutes);
app.use("/tasks", taskRoutes);
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

initSocket(server);
startReminderScheduler();

sequelize.authenticate()
    .then(() => logger.info("Database connection has been established successfully."))
    .catch((err) => logger.error(`Unable to connect to the database: ${err}`));

server.listen(PORT, () => {
    logger.info(`Server is running on port ${PORT}`);
});