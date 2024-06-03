import { NextFunction, Request, Response } from "express"
import { StatusCodes } from "http-status-codes"
import { AnyZodObject } from "zod"
import { RequestError } from "../utils/errors"
export default (schema: AnyZodObject) =>
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      await schema.parseAsync({
        body: req.body,
        query: req.query,
        params: req.params,
      })
      return next()
    } catch (error) {
      throw new RequestError(
        StatusCodes.BAD_REQUEST,
        "request validation failed",
        error
      )
    }
  }
