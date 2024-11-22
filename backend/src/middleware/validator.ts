import { NextFunction, Request, Response } from "express"
import { StatusCodes } from "http-status-codes"
import { AnyZodObject, ZodError } from "zod"

export const validator = (schema: AnyZodObject) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      await schema.parseAsync({
        body: req.body as unknown,
        query: req.query as unknown,
        params: req.params as unknown,
      })
      return next()
    } catch (error) {
      if (error instanceof ZodError) {
        res.status(StatusCodes.BAD_REQUEST).json({
          status: StatusCodes.BAD_REQUEST,
          message: "request validation failed",
          error,
        })
      }
    }
  }
}
