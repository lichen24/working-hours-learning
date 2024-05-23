import { NextFunction, Request, Response } from "express"
import { z } from "zod"
import playbookService from "./playbook.service"
import { createPlaybook } from "./playbook.validator"
import { StatusCodes } from "http-status-codes"

//Function to create new playbook entry
const createNewPlaybookEntry = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const body = req.body as z.infer<typeof createPlaybook>["body"]

    //Creating the playbook according to the data given
    await playbookService.create(body)
    res.sendStatus(StatusCodes.CREATED)
  } catch (error) {
    next(error)
  }
}

//Function to list all playbooks
const listPlaybooks = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const data = await playbookService.getAll()
    res.status(StatusCodes.OK).json(data)
  } catch (error) {
    next(error)
  }
}

//Function to list a playbook by it's ID
const listOnePlaybookById = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params
    const playbookEntry = await playbookService.getById(id)

    res.sendStatus(StatusCodes.OK).json(playbookEntry)
  } catch (error) {
    next(error)
  }
}

const deletePlaybookById = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try{
    const { id } = req.params
    await playbookService.deleteById(id)
    res.sendStatus(StatusCodes.OK);
  } catch (error) {
    next(error)
  }
}

export const playbookController = {
  createNewPlaybookEntry,
  listPlaybooks,
  listOnePlaybookById,
  deletePlaybookById,
}
