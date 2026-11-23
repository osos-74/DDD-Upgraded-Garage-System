export class InvalidOperationException extends Error {
  constructor() {
    super(
      `Invalid operation`,
    );

    this.name = 'InvalidOperationException';
  }
}
