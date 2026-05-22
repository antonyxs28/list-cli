import type { Task } from "../types/task.js";

export async function fetchTasks(): Promise<Task[]> {
  const response = await fetch("http://localhost:3000/tasks");
  if (!response.ok) {
    throw new Error("Failed to fetch tasks");
  }
  return (await response.json()) as Task[];
}

export async function addTask(title: string): Promise<Task> {
  const newTask: Omit<Task, "id"> = {
    title,
    completed: false,
  };
  const response = await fetch("http://localhost:3000/tasks", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(newTask),
  });
  if (!response.ok) {
    throw new Error("Failed to add task");
  }
  return (await response.json()) as Task;
}

export async function completeTask(id: number): Promise<Task> {
  const response = await fetch(`http://localhost:3000/tasks/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ completed: true }),
  });
  if (!response.ok) {
    throw new Error("Failed to complete task");
  }
  return (await response.json()) as Task;
}
