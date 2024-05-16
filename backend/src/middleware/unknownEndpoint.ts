import { Request, Response, NextFunction } from "express";
import { UnkownEndpointError } from "../utils/errors";

const unknownEndpoint = (
  request: Request,
  response: Response,
  next: NextFunction
) => {
  return next(new UnkownEndpointError());
};

export default unknownEndpoint;
