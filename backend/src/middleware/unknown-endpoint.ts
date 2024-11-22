import { NextFunction, Request, Response } from "express"
import { StatusCodes } from "http-status-codes"
import { RequestError } from "../utils/errors"

const unknownEndpoint = (
  _req: Request,
  _res: Response,
  _next: NextFunction
) => {
  throw new RequestError(StatusCodes.NOT_FOUND, "Unknown endpoint")
}

export default unknownEndpoint
