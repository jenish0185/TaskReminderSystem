"use strict";

module.exports = {
    async up(queryInterface) {
        await queryInterface.bulkInsert("tasks", [
            {
                title: "Buy groceries",
                description: "Milk, Bread, Eggs",
                duedate: new Date("2026-05-10T10:00:00Z"),
                status: "pending",
                createdAt: new Date(),
                updatedAt: new Date()
            },
            {
                title: "Team meeting",
                description: "Weekly sync with the dev team",
                duedate: new Date("2026-05-08T09:00:00Z"),
                status: "pending",
                createdAt: new Date(),
                updatedAt: new Date()
            },
            {
                title: "Submit report",
                description: "Submit Q2 progress report to manager",
                duedate: new Date("2026-05-07T17:00:00Z"),
                status: "completed",
                createdAt: new Date(),
                updatedAt: new Date()
            },
            {
                title: "Fix login bug",
                description: "Resolve authentication issue on mobile",
                duedate: new Date("2026-05-09T12:00:00Z"),
                status: "pending",
                createdAt: new Date(),
                updatedAt: new Date()
            },
            {
                title: "Read TypeScript docs",
                description: "Go through generics and utility types",
                duedate: new Date("2026-05-11T20:00:00Z"),
                status: "pending",
                createdAt: new Date(),
                updatedAt: new Date()
            }
        ]);
    },

    async down(queryInterface) {
        await queryInterface.bulkDelete("tasks", {});
    }
};