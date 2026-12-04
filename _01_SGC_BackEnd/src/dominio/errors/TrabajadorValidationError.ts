export class TrabajadorValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "TrabajadorValidationError";
  }
}