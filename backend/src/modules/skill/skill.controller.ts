import { Request, Response } from "express"
import { StatusCodes } from "http-status-codes"
import { skillService } from "./skill.service"
import { z } from "zod"
import { skillValidator } from "./skill.validator"

/**
 * Function to create a new skill
 *
 * Responds with CREATED(201)
 */
const createSkill = async (req: Request, res: Response) => {
  const body = req.body as z.infer<
    typeof skillValidator.createSkillValidator
  >["body"]

  await skillService.create(body)

  res.sendStatus(StatusCodes.CREATED)
}

const getAllSkills = async (req: Request, res: Response) => {
  const skills = await skillService.getAllSkills()
  res.status(StatusCodes.OK).json(skills)
}

export const skillController = {
  createSkill,
  getAllSkills,
}
