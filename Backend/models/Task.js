import { DataTypes } from "@sequelize/core";
import { sequelize } from "../sequelizeConnection.js";

const Task = sequelize.define(
  "Task",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },

    userId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },

    taskTitle: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    taskDescription: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
  },
  {
    tableName: "tasks",
    timestamps: true,
  }
);

export default Task;