import { ErrorRequestHandler } from "express"
import { RequestError } from "../utils/errors"

const errorHandler: ErrorRequestHandler = (
  err: RequestError,
  _req,
  res,
  _next
) => {
  console.log(err)
  console.log("--------------------------------------------------------------")
  console.log()

  const errorStatus = err.status || 500
  const errorMessage = err.message || "Something went wrong"

  res.status(errorStatus).json({
    status: errorStatus,
    message: errorMessage,
    error: err.error,
  })
}

export default errorHandler
