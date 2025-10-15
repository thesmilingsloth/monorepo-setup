export class HttpError extends Error {
  status?: number;
  code?: string;
  originalError?: unknown;

  constructor(
    message: string,
    status?: number,
    code?: string,
    originalError?: unknown
  ) {
    super(message);
    this.status = status;
    this.code = code;
    this.originalError = originalError;

    // This line is necessary for proper inheritance in TypeScript
    Object.setPrototypeOf(this, HttpError.prototype);
  }
}
