import { DataTypes, Model } from "sequelize";
import sequelize from "../config/database.js";

class User extends Model {
    declare id: number;
    declare email: string;
    declare password: string;
    declare createdAt: Date;
    declare updatedAt: Date;
}

User.init(
    {
        id: {
            type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true
        },
        email: {
            type: DataTypes.STRING, allowNull: false, unique: true
        },
        password: {
            type: DataTypes.STRING, allowNull: false
        },
        createdAt: {
            type: DataTypes.DATE, allowNull: false
        },
        updatedAt: {
            type: DataTypes.DATE, allowNull: false
        }
    },
    {
        sequelize,
        modelName: "User",
        tableName: "users",
        freezeTableName: true
    }
);

export default User;