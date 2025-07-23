import { StatusCodes } from "http-status-codes"
import { Request, Response } from "express"
import { languageService } from "./language.service"

const getAllLanguages = async (_: Request, res: Response) => {
  const languages = await languageService.getAllLanguages()
  res.status(StatusCodes.OK).json(languages)
}

export const languageController = {
  getAllLanguages,
}
