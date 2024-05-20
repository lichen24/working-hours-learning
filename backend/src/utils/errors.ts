import { StatusCodes } from "http-status-codes";

export class RequestError extends Error {
  status: number;

  constructor(status: StatusCodes, message: string) {
    super(message);
    this.status = status;
  }
}
