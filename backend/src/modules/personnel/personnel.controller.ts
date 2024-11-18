import { Request, Response } from "express"
import { StatusCodes } from "http-status-codes"
import { personnelService } from "./personnel.service"

const getCurrentPersonnel = async (req: Request, res: Response) => {
  const currentPersonnel = await personnelService.getPersonnel()
  res.status(StatusCodes.OK).json(currentPersonnel)
}

export const personnelController = {
  getCurrentPersonnel,
}
