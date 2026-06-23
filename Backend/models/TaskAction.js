import { DataTypes } from "@sequelize/core";
import { sequelize } from "../sequelizeConnection.js";

const TaskAction = sequelize.define(
  "TaskAction",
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

    taskAction: {
      type: DataTypes.ENUM(
        "create",
        "update",
        "delete"
      ),
      allowNull: false,
    },

    metadata: {
      type: DataTypes.JSONB,
      allowNull: true,
    },
  },
  {
    tableName: "task_actions",
    timestamps: true,
  }
);

export default TaskAction;