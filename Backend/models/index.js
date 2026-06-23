import User from "./User.js";
import Task from "./Task.js";
import TaskAction from "./TaskAction.js";

User.hasMany(Task, {
  foreignKey: "userId",
});

Task.belongsTo(User, {
  foreignKey: "userId",
});

User.hasMany(TaskAction, {
  foreignKey: "userId",
});

TaskAction.belongsTo(User, {
  foreignKey: "userId",
});

export {
  User,
  Task,
  TaskAction,
};