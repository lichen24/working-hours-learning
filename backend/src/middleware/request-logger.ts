import { Request, Response, NextFunction } from "express"

const requestLogger = (
  request: Request,
  _: Response,
  next: NextFunction
) => {
  console.log("--------------------------------------------------------------")
  console.log("Method:", request.method)
  console.log("Path:  ", request.path)
  console.log("Body:  ", request.body)
  console.log("--------------------------------------------------------------")
  console.log()
  next()
}

export default requestLogger
