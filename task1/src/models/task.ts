import { DataTypes, Model } from "sequelize";
import sequelize from "../config/database.js";

class Task extends Model {
    declare id: number;
    declare title: string;
    declare description: string;
    declare duedate: Date;
    declare status: string;
    declare createdAt: Date;
    declare updatedAt: Date;
}

Task.init(
    {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
        },
        title: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        description: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        duedate: {
            type: DataTypes.DATE,
            allowNull: false,
        },
        status: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        createdAt: {
            type: DataTypes.DATE,
            allowNull: false,
        },
        updatedAt: {
            type: DataTypes.DATE,
            allowNull: false,
        },
    },
    {
        sequelize,
        modelName: "Task",
        tableName: "tasks",
        freezeTableName: true,
    },
);

export default Task;
