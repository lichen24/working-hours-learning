import { Request, Response } from 'express'
import { StatusCodes } from 'http-status-codes'
import { z } from 'zod'
import { RequestError } from '../../utils/errors'
import { skillService } from './skill.service'
import { skillValidator } from './skill.validator'

// Function to get all skills
const getAllSkills = async (req: Request, res: Response) => {
  const skills = await skillService.getAllSkills()
  res.status(StatusCodes.OK).json(skills)
}

// Function to create a new skill
const createSkill = async (req: Request, res: Response) => {
  const body = req.body as z.infer<
    typeof skillValidator.createSkillValidator
  >['body']

  await skillService.create(body)
  res.sendStatus(StatusCodes.CREATED)
}

// Funtion to add skill on a user
const addSkillOnUser = async (req: Request, res: Response) => {
  const { userId } = req.params as z.infer<
    typeof skillValidator.addSkillOnUserValidator
  >['params']

  if ((await req.user?.userId) !== userId) {
    throw new RequestError(StatusCodes.UNAUTHORIZED, ' Not allowed')
  }

  const body = req.body as z.infer<
    typeof skillValidator.addSkillOnUserValidator
  >['body']

  await skillService.addSkillOnUser({ id: userId }, body, {
    userId: userId,
    skillId: body.skill,
  })
  res.sendStatus(StatusCodes.OK)
}

//Function to remove skill from user
const removeSkillOnUser = async (req: Request, res: Response) => {
  const params = req.params as z.infer<
    typeof skillValidator.removeSkillOnUserValidator
  >['params']

  if ((await req.user?.userId) !== params.userId) {
    throw new RequestError(StatusCodes.UNAUTHORIZED, ' Not allowed')
  }

  const body = req.body as z.infer<
    typeof skillValidator.removeSkillOnUserValidator
  >['body']

  await skillService.removeSkillOnUser({
    userId: params.userId,
    skillId: body.skill,
  })
  res.sendStatus(StatusCodes.OK)
}

// Function to delete skill by its ID
const deleteSkillById = async (req: Request, res: Response) => {
  const { skillId } = req.params as z.infer<
    typeof skillValidator.getSkillByIdValidator
  >['params']

  await skillService.deleteSkillById({ id: skillId })
  res.sendStatus(StatusCodes.OK)
}

export const skillController = {
  getAllSkills,
  createSkill,
  addSkillOnUser,
  removeSkillOnUser,
  deleteSkillById,
}
