import express from "express";
import sequelize from "./config/database.js";
import taskRoutes from "./routes/taskRoutes.js";
import swaggerUi from "swagger-ui-express";
import swaggerSpec from "./docs/swagger.js";
const app = express();
const PORT = process.env.PORT || 3000;
app.use(express.json());
app.use("/tasks", taskRoutes);
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
sequelize.authenticate()
    .then(() => console.log("Database connection established successfully."))
    .catch((err) => console.error("Unable to connect to the database:", err));
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
//# sourceMappingURL=index.js.map