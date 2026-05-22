import chalk from "chalk";
import { addTask, completeTask, fetchTasks } from "./services/task-service.js";
import inquirer from "inquirer";

export async function mainMenu() {
  while (true) {
    const { option } = await inquirer.prompt({
      type: "list",
      name: "option",
      message: "Escolha uma opção:",
      choices: [
        "Adicionar tarefa",
        "Listar tarefas",
        "Concluir tarefa",
        "Sair",
      ],
    });

    if (option === "Sair") {
      console.log(chalk.yellow("Saindo..."));
      return;
    }

    if (option === "Adicionar tarefa") {
      const { title } = await inquirer.prompt({
        type: "input",
        name: "title",
        message: "Digite o nome da tarefa:",
      });
      try {
        const task = await addTask(title);
        console.log(chalk.green("Tarefa adicionada:"), task.title || title);
      } catch (err) {
        console.error(chalk.red("Falha ao adicionar tarefa:"), err);
      }
      continue;
    }

    if (option === "Listar tarefas") {
      try {
        const tasks = await fetchTasks();
        if (!tasks || tasks.length === 0) {
          console.log(chalk.yellow("Nenhuma tarefa encontrada."));
        } else {
          console.log(chalk.cyan("Tarefas:"));
          tasks.forEach((t) => {
            console.log(
              `${t.id}. ${t.title} ${t.completed ? chalk.green("(concluída)") : ""}`,
            );
          });
        }
      } catch (err) {
        console.error(chalk.red("Falha ao listar tarefas:"), err);
      }
      continue;
    }

    if (option === "Concluir tarefa") {
      try {
        const tasks = await fetchTasks();
        if (!tasks || tasks.length === 0) {
          console.log(chalk.yellow("Nenhuma tarefa para concluir."));
          continue;
        }
        const { id } = await inquirer.prompt({
          type: "list",
          name: "id",
          message: "Selecione a tarefa a concluir:",
          choices: tasks.map((t) => ({
            name: `${t.title} ${t.completed ? "(concluída)" : ""}`,
            value: t.id,
          })),
        });
        const updated = await completeTask(id as number);
        console.log(chalk.green("Tarefa concluída:"), updated.title);
      } catch (err) {
        console.error(chalk.red("Falha ao concluir tarefa:"), err);
      }
      continue;
    }
  }
}
