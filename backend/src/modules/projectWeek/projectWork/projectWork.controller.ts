import { NextFunction, Request, Response } from "express"
import { z } from "zod"
import projectWorkService from "./projectWork.service"
import {
  createProjectWork,
  updateProjectWork,
  verifyProjectWork,
} from "./projectWork.validator"
import { RequestError } from "../../../utils/errors"
import { StatusCodes } from "http-status-codes"

//Creates new projectWork entry
const createNewProjectWork = async (req: Request, res: Response) => {
  const body = req.body as z.infer<typeof createProjectWork>["body"]
  const newWork = await projectWorkService.create(body)
  res.status(201).json({ created: newWork }).sendStatus(StatusCodes.CREATED)
  if (!newWork) {
    throw new RequestError(
      StatusCodes.BAD_REQUEST,
      "Issue with non existing user, project or course or even missing project week (╬▔皿▔)╯"
    )
  }
}
//SentsProjectWork
const sentExistingProjectWork = async (req: Request, res: Response) => {
  const body = req.body as z.infer<typeof updateProjectWork>["body"]
  const data = await projectWorkService.update(req.params.id, body)
  console.log(data)
  res.status(200).json(data).sendStatus(StatusCodes.OK)
}

//verifySingularProjectWork
const verifySentProjectWork = async (req: Request, res: Response) => {
  const body = req.body as z.infer<typeof verifyProjectWork>["body"]
  const data = await projectWorkService.verify(req.params.id, body)
  console.log(data)
  res.status(200).json(data).sendStatus(StatusCodes.OK)
}
export const projectWorkController = {
  createNewProjectWork,
  sentExistingProjectWork,
  verifySentProjectWork,
}
