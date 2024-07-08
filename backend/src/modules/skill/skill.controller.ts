import { Request, Response } from "express"
import { StatusCodes } from "http-status-codes"
import { z } from "zod"
import { skillService } from "./skill.service"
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

/**
 * Function to delete skill by its ID
 * Takes ID of the skill from URL parameters
 *
 * Responds with OK(200)
 */
const deleteSkillById = async (req: Request, res: Response) => {
  const { id } = req.params as z.infer<
    typeof skillValidator.getSkillByIdValidator
  >["params"]

  await skillService.deleteSkillById({ id })
  res.sendStatus(StatusCodes.OK)
}

/**
 * Function to get all skills
 *
 * Responds with OK(200) and a json which has an array of skill objects
 */
const getAllSkills = async (req: Request, res: Response) => {
  const skills = await skillService.getAllSkills()
  res.status(StatusCodes.OK).json(skills)
}

export const skillController = {
  createSkill,
  deleteSkillById,
  getAllSkills,
}
