import express from "express";
import { CreateTaskUseCase } from "../application/create-task.usecase";

const app = express();
app.use(express.json());

app.post("/tasks", (req, res) => {
  const useCase = new CreateTaskUseCase();
  const task = useCase.execute(req.body.title);
  res.status(201).json(task);
});

export default app;
