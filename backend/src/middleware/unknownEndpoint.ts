import { Request, Response, NextFunction } from "express";
import { RequestError } from "../utils/errors";
import { StatusCodes } from "http-status-codes";

const unknownEndpoint = (
  request: Request,
  response: Response,
  next: NextFunction
) => {
  return next(new RequestError(StatusCodes.NOT_FOUND, "Unknown endpoint"));
};

export default unknownEndpoint;
