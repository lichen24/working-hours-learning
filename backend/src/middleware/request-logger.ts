import { NextFunction, Request, Response } from "express"

const SENSITIVE_ROUTES = ["/api/v1/auth/login", "/api/v1/auth/register"]

const requestLogger = (request: Request, _: Response, next: NextFunction) => {
  const isSensitive =
    SENSITIVE_ROUTES.includes(request.path) ||
    request.path.startsWith("/api/v1/user") ||
    console.log(
      "--------------------------------------------------------------"
    )
  console.log("Method:", request.method)
  console.log("Path:  ", request.path)

  if (isSensitive) {
    console.log("Body:  [REDACTED]")
  } else {
    console.log("Body:  ", request.body)
  }

  console.log(
    "--------------------------------------------------------------\n"
  )

  next()
}

export default requestLogger
