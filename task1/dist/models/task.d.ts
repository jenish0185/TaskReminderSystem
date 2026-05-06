import { Model } from "sequelize";
declare class Task extends Model {
    id: number;
    title: string;
    description: string;
    duedate: Date;
    status: string;
    createdAt: Date;
    updatedAt: Date;
}
export default Task;
//# sourceMappingURL=task.d.ts.map