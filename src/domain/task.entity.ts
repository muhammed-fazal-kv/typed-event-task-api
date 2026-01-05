export class Task {
  constructor(
    public readonly id: string,
    public title: string,
    public completed = false
  ) {}

  complete() {
    this.completed = true;
  }
}
