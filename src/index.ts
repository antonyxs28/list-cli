import chalk from "chalk";
import { mainMenu } from "./menu.js";

mainMenu().catch((error) => {
  console.error(chalk.red("An error occurred:"), error);
});
