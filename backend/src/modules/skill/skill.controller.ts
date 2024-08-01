import { Request, Response } from "express"
import { StatusCodes } from "http-status-codes"
import { z } from "zod"
import { skillService } from "./skill.service"
import { skillValidator } from "./skill.validator"

// Function to get all skills
const getAllSkills = async (req: Request, res: Response) => {
  const skills = await skillService.getAllSkills()
  res.status(StatusCodes.OK).json(skills)
}

// Function to create a new skill
const createSkill = async (req: Request, res: Response) => {
  const body = req.body as z.infer<
    typeof skillValidator.createSkillValidator
  >["body"]

  await skillService.create(body)
  res.sendStatus(StatusCodes.CREATED)
}

// Function to delete skill by its ID
const deleteSkillById = async (req: Request, res: Response) => {
  const { skillId } = req.params as z.infer<
    typeof skillValidator.getSkillByIdValidator
  >["params"]

  await skillService.deleteSkillById({ id: skillId })
  res.sendStatus(StatusCodes.OK)
}

export const skillController = {
  createSkill,
  deleteSkillById,
  getAllSkills,
}
