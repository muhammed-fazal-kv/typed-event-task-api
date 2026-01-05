import { CreateTaskUseCase } from "../src/application/create-task.usecase";

describe("CreateTaskUseCase", () => {
  it("creates a task successfully", () => {
    const useCase = new CreateTaskUseCase();
    const task = useCase.execute("My Task");

    expect(task.title).toBe("My Task");
    expect(task.completed).toBe(false);
  });
});
