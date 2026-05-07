"use strict";

const bcrypt = require("bcrypt");

module.exports = {
    async up(queryInterface) {
        const hashedPassword = await bcrypt.hash("password123", 10);
        await queryInterface.bulkInsert("users", [
            {
                email: "admin@example.com",
                password: hashedPassword,
                createdAt: new Date(),
                updatedAt: new Date()
            },
            {
                email: "user@example.com",
                password: hashedPassword,
                createdAt: new Date(),
                updatedAt: new Date()
            }
        ]);
    },

    async down(queryInterface) {
        await queryInterface.bulkDelete("users", {});
    }
};