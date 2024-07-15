import { Request, Response } from "express"
import { StatusCodes } from "http-status-codes"
import { personelService } from "./personel.service"
import { personelResponseUtils } from "./response-utils/response-utils.personel"

const getCurrentPersonel = async (req: Request, res: Response) => {
  const currentPersonel = await personelService.getPersonel()
  res
    .status(StatusCodes.OK)
    .json(currentPersonel.map(personelResponseUtils.getPersonelResponse))
}

export const personelController = {
  getCurrentPersonel,
}
