export class ProductoValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ProductoValidationError";
  }
}