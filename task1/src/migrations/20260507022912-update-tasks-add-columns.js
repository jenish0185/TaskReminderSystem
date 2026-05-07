export async function up(queryInterface, Sequelize) {
    await queryInterface.addColumn("tasks", "description", {
        type: Sequelize.STRING,
        allowNull: false,
        defaultValue: ""
    });
    await queryInterface.addColumn("tasks", "status", {
        type: Sequelize.STRING,
        allowNull: false,
        defaultValue: "pending"
    });
    await queryInterface.removeColumn("tasks", "completed");
    await queryInterface.renameColumn("tasks", "dueDate", "duedate");
}

export async function down(queryInterface, Sequelize) {
    await queryInterface.removeColumn("tasks", "description");
    await queryInterface.removeColumn("tasks", "status");
    await queryInterface.addColumn("tasks", "completed", {
        type: Sequelize.BOOLEAN,
        defaultValue: false
    });
    await queryInterface.renameColumn("tasks", "duedate", "dueDate");
}