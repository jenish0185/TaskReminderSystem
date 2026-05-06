import swaggerJSDoc from "swagger-jsdoc";
const options = {
    definition: {
        openapi: "3.0.0",
        info: {
            title: "Task Reminder API",
            version: "1.0.0",
            description: "API documentation for the Task Reminder application",
        },
        servers: [{ url: "http://localhost:3000", description: "Development server" }],
        components: {
            schemas: {
                Task: {
                    type: "object",
                    properties: {
                        id: { type: "integer", example: 1 },
                        title: { type: "string", example: "Buy groceries" },
                        description: { type: "string", example: "Milk, Bread, Eggs" },
                        duedate: { type: "string", format: "date-time", example: "2024-12-31T23:59:59Z" },
                        status: { type: "string", example: "pending" },
                    },
                },
            },
        },
    },
    apis: ["./dist/routes/*.js"], // ← compiled JS files, where JSDoc comments end up
};
const swaggerSpec = swaggerJSDoc(options);
export default swaggerSpec;
//# sourceMappingURL=swagger.js.map