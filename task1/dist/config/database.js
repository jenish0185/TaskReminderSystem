import dotenv from 'dotenv';
import { Sequelize } from 'sequelize';
dotenv.config();
const dbUrl = process.env.DATABASE_URL;
// const sequelize = new Sequelize('my_database', 'my_user', 'my_password', {
//   host: 'localhost',
//   dialect: 'postgres',
//   logging: false, // Disable logging; default: console.log
// });
const sequelize = new Sequelize(dbUrl, {
    dialect: 'postgres',
    logging: false, // Disable logging; default: console.log
});
export default sequelize;
//# sourceMappingURL=database.js.map