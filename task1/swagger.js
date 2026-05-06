import swaggerAutoGen from "swagger-autogen";

const doc = {
    info: {
        title: "Task Reminder API",
        description: "API for managing task reminders"
    },
    host: "localhost:3000",
    schemes: ["http"],
};

const outputFile = "./src/docs/swagger.json";
const endpointsFiles = ["./src/index.ts"];