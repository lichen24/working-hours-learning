import { Request, Response } from "express"
import { StatusCodes } from "http-status-codes"
import { staffService } from "./staff.service"

const getCurrentStaff = async (_: Request, res: Response) => {
  const currentStaff = await staffService.getStaff()
  console.log(currentStaff)
  res.status(StatusCodes.OK).json(currentStaff)
}

export const staffController = {
  getCurrentStaff,
}
