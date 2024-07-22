import { Request, Response } from "express"
import { StatusCodes } from "http-status-codes"
import { personelService } from "./personel.service"

const getCurrentPersonel = async (req: Request, res: Response) => {
  const currentPersonel = await personelService.getPersonel()
  res.status(StatusCodes.OK).json(currentPersonel)
}

export const personelController = {
  getCurrentPersonel,
}
