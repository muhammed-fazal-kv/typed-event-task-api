import { Task } from "../domain/task.entity";
import { randomUUID } from "crypto";

export class CreateTaskUseCase {
  execute(title: string): Task {
    if (!title) {
      throw new Error("Title is required");
    }
    return new Task(randomUUID(), title);
  }
}
