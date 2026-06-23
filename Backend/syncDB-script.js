import "./models/index.js";
import { sequelize } from "./sequelizeConnection.js";

try {
  await sequelize.sync({ alter: true });
  console.log("Database synced successfully");
  process.exit(0);
} catch (error) {
  console.error("Sync failed:", error);
  process.exit(1);
}