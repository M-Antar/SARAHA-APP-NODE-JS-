import cron from "node-cron";
import { User } from "../../model/user.model.js";


export const startDeleteInactiveUsersCron = () => {
  cron.schedule("0 0 * * *", async () => {
    try {
      const oneYearAgo = new Date();
      oneYearAgo.setFullYear(oneYearAgo.getFullYear() - 1);

      const result = await User.deleteMany({ lastActive: { $lt: oneYearAgo } });

      console.log(` Deleted ${result.deletedCount} inactive users`);
    } catch (error) {
      console.error("Error deleting inactive users:", error);
    }
  });
};
