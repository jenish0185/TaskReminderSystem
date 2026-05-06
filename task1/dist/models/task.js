import { DataTypes, Model } from "sequelize";
import sequelize from "../config/database.js";
class Task extends Model {
}
Task.init({
    id: {
        type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true
    },
    title: {
        type: DataTypes.STRING, allowNull: false
    },
    description: {
        type: DataTypes.STRING, allowNull: false
    },
    duedate: {
        type: DataTypes.DATE, allowNull: false
    },
    status: {
        type: DataTypes.STRING, allowNull: false
    },
    createdAt: {
        type: DataTypes.DATE, allowNull: false
    },
    updatedAt: {
        type: DataTypes.DATE, allowNull: false
    }
}, { sequelize, modelName: "Task" });
export default Task;
//# sourceMappingURL=task.js.map