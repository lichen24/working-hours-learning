import { Prisma } from "@prisma/client"
import { ErrorRequestHandler } from "express"
import { StatusCodes } from "http-status-codes"
import { RequestError } from "../utils/errors"

const prismaErrorHandler: ErrorRequestHandler = async (
  error: Error,
  _req,
  _res,
  next
) => {
  if (error instanceof Prisma.PrismaClientKnownRequestError) {
    switch (error.code) {
      case "P1000":
        throw new RequestError(
          StatusCodes.UNAUTHORIZED,
          "Authentication failed. Please check your database credentials."
        )
      case "P1001":
        throw new RequestError(
          StatusCodes.GATEWAY_TIMEOUT,
          "Database connection timed out. Please check if the database is online and accessible."
        )
      case "P1008":
        throw new RequestError(
          StatusCodes.REQUEST_TIMEOUT,
          "Query error: Unable to parse the query. Please check the syntax."
        )

      case "P2000":
        throw new RequestError(
          StatusCodes.REQUEST_TOO_LONG,
          "Value too long for column. Please reduce input length."
        )
      case "P2001":
        throw new RequestError(
          StatusCodes.NOT_FOUND,
          "No matching record found. Please verify your search criteria."
        )
      case "P2002":
        throw new RequestError(
          StatusCodes.CONFLICT,
          "Duplicate value detected in a unique field. Please use a different value."
        )
      case "P2003":
        throw new RequestError(
          StatusCodes.CONFLICT,
          "Foreign key constrait failed!"
        )
      case "P2005":
        throw new RequestError(
          StatusCodes.BAD_REQUEST,
          "Invalid data for this field. Please check the input format."
        )
      case "P2006":
        throw new RequestError(
          StatusCodes.CONFLICT,
          "Data type mismatch. Check that the input matches the expected format."
        )
      case "P2012":
        throw new RequestError(
          StatusCodes.BAD_REQUEST,
          "Missing required field. Please include all mandatory fields."
        )
      case "P2025":
        throw new RequestError(StatusCodes.NOT_FOUND, "No such record")
      case "P4001":
        throw new RequestError(
          StatusCodes.NOT_FOUND,
          "No data available. Check if records exist for this query."
        )
      case "P5000":
        throw new RequestError(
          StatusCodes.GATEWAY_TIMEOUT,
          "Network error: Unable to connect to the database. Please check your network settings."
        )
      default:
        throw new RequestError(
          StatusCodes.INTERNAL_SERVER_ERROR,
          "Unexpected error occured"
        )
    }
  }
  next(error)
}

export default prismaErrorHandler
