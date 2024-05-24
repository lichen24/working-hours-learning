import { Request, Response } from "express"
import { z } from "zod"
import playbookService from "./playbook.service"
import { createPlaybook } from "./playbook.validator"
import { StatusCodes } from "http-status-codes"
//Function to create new playbook entry
const createNewPlaybookEntry = async (req: Request, res: Response) => {
  const body = req.body as z.infer<typeof createPlaybook>["body"]
  const userId = await playbookService.fetchUserId(req, res)

  //Creating the playbook according to the data given
  await playbookService.create(body, userId)
  res.sendStatus(StatusCodes.CREATED)
}

//Function to list all playbooks
const listPlaybooks = async (req: Request, res: Response) => {
  const data = await playbookService.getAll()
  playbookService.fetchUserId(req, res)
  res.status(StatusCodes.OK).json(data)
}

// Call the function to fetch the userId

//Function to list a playbook by it's ID
const listOnePlaybookById = async (req: Request, res: Response) => {
  const { id } = req.params
  const playbookEntry = await playbookService.getById(id)

  res.sendStatus(StatusCodes.OK).json(playbookEntry)
}

const deletePlaybookById = async (req: Request, res: Response) => {
  const { id } = req.params
  await playbookService.deleteById(id)
  res.sendStatus(StatusCodes.OK)
}

export const playbookController = {
  createNewPlaybookEntry,
  listPlaybooks,
  listOnePlaybookById,
  deletePlaybookById,
}
