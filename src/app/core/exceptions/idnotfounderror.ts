export class IdNotFoundError extends Error {
  constructor(m: string) {
    super(m);
    Object.setPrototypeOf(this, IdNotFoundError.prototype);
  }
}
