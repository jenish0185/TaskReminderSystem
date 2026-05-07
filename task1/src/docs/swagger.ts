import swaggerJSDoc from "swagger-jsdoc";

const options: swaggerJSDoc.Options = {
    definition: {
        openapi: "3.0.0",
        info: {
            title: "Task Reminder API",
            version: "1.0.0",
            description: "API documentation for the Task Reminder application",
        },
        servers: [{ url: "http://localhost:3000", description: "Development server" }],
        components: {
            securitySchemes: {
                bearerAuth: {
                    type: "http",
                    scheme: "bearer",
                    bearerFormat: "JWT"
                }
            },
            schemas: {
                Auth: {
                    type: "object",
                    required: ["email", "password"],
                    properties: {
                        email: { type: "string", example: "user@example.com" },
                        password: { type: "string", example: "password123" }
                    }
                },
                Task: {
                    type: "object",
                    required: ["title", "description", "duedate", "status"],
                    properties: {
                        title: { type: "string", example: "Buy groceries" },
                        description: { type: "string", example: "Milk, Bread, Eggs" },
                        duedate: { type: "string", format: "date-time", example: "2024-12-31T23:59:59Z" },
                        status: { type: "string", example: "pending" }
                    }
                }
            }
        },
    },
    apis: ["./dist/routes/*.js"]
};

const swaggerSpec = swaggerJSDoc(options);

export default swaggerSpec;