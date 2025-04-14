import { Request, Response } from "express"
import { StatusCodes } from "http-status-codes"
import { z } from "zod"
import { RequestError } from "../../utils/errors"
import { skillService } from "./skill.service"
import { skillValidator } from "./skill.validator"

// Function to get all skills
const getAllSkills = async (_req: Request, res: Response) => {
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

// Function to update a skill
const updateSkill = async (req: Request, res: Response) => {
  const { skillId } = req.params as z.infer<
    typeof skillValidator.updateSkillValidator
  >["params"]

  const body = req.body as z.infer<
    typeof skillValidator.updateSkillValidator
  >["body"]

  await skillService.updateSkill({ id: skillId }, body)
  res.sendStatus(StatusCodes.OK)
}

// Function to add skill on role
const addSkillOnRole = async (req: Request, res: Response) => {
  const { skillId } = req.params as z.infer<
    typeof skillValidator.addSkillOnRoleValidator
  >["params"]

  const body = req.body as z.infer<
    typeof skillValidator.addSkillOnRoleValidator
  >["body"]

  await skillService.addSkillOnRole({ skillId, roleId: body.roleId })
  res.sendStatus(StatusCodes.CREATED)
}

// Function to add skill on a project
const addSkillOnProject = async (req: Request, res: Response) => {
  const { skillId } = req.params as z.infer<
    typeof skillValidator.addSkillOnProjectValidator
  >["params"]

  const body = req.body as z.infer<
    typeof skillValidator.addSkillOnProjectValidator
  >["body"]

  await skillService.addSkillOnProject({ skillId, projectId: body.projectId })
  res.sendStatus(StatusCodes.CREATED)
}

// Function to add skill on a user
const addSkillOnUser = async (req: Request, res: Response) => {
  const { userId } = req.params as z.infer<
    typeof skillValidator.addSkillOnUserValidator
  >["params"]

  if (req.user?.userId !== userId) {
    throw new RequestError(StatusCodes.UNAUTHORIZED, " Not allowed")
  }

  const body = req.body as z.infer<
    typeof skillValidator.addSkillOnUserValidator
  >["body"]

  await skillService.addSkillOnUser({ id: userId }, body, {
    userId: userId,
    skillId: body.skill,
  })
  res.sendStatus(StatusCodes.OK)
}

// Function to change skill type
const changeSkillType = async (req: Request, res: Response) => {
  const { skillId } = req.params as z.infer<
    typeof skillValidator.getSkillByIdValidator
  >["params"]

  await skillService.changeSkillType({ id: skillId })
  res.sendStatus(StatusCodes.OK)
}

// Function to remove skill from role
const removeSkillOnRole = async (req: Request, res: Response) => {
  const { skillId } = req.params as z.infer<
    typeof skillValidator.removeSkillOnRoleValidator
  >["params"]

  const { roleId } = req.body as z.infer<
    typeof skillValidator.removeSkillOnRoleValidator
  >["body"]

  await skillService.removeSkillOnRole({
    roleId,
    skillId,
  })
  res.sendStatus(StatusCodes.OK)
}

// Function to remove skill on project
const removeSkillOnProject = async (req: Request, res: Response) => {
  const { skillId } = req.params as z.infer<
    typeof skillValidator.removeSkillOnProjectValidator
  >["params"]

  const { projectId } = req.body as z.infer<
    typeof skillValidator.removeSkillOnProjectValidator
  >["body"]

  await skillService.removeSkillOnProject({ skillId, projectId })
  res.sendStatus(StatusCodes.OK)
}

//Function to remove skill from user
const removeSkillOnUser = async (req: Request, res: Response) => {
  const params = req.params as z.infer<
    typeof skillValidator.removeSkillOnUserValidator
  >["params"]

  if (req.user?.userId !== params.userId) {
    throw new RequestError(StatusCodes.UNAUTHORIZED, " Not allowed")
  }

  const body = req.body as z.infer<
    typeof skillValidator.removeSkillOnUserValidator
  >["body"]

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
  >["params"]

  await skillService.deleteSkillById({ id: skillId })
  res.sendStatus(StatusCodes.OK)
}

export const skillController = {
  getAllSkills,
  createSkill,
  updateSkill,
  addSkillOnRole,
  addSkillOnProject,
  addSkillOnUser,
  changeSkillType,
  removeSkillOnRole,
  removeSkillOnProject,
  removeSkillOnUser,
  deleteSkillById,
}
