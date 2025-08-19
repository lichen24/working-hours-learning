import { Request, Response } from "express"
import { StatusCodes } from "http-status-codes"
import { z } from "zod"
import { skillService } from "./skill.service"
import { skillValidator } from "./skill.validator"

const getAllSkills = async (req: Request, res: Response) => {
  const query = req.query as z.infer<
    typeof skillValidator.getPaginatedSkillsValidator
  >["query"]
  const skills = await skillService.getAllSkills(query)
  res.status(StatusCodes.OK).json(skills)
}

const createSkill = async (req: Request, res: Response) => {
  const body = req.body as z.infer<
    typeof skillValidator.createSkillValidator
  >["body"]

  await skillService.create(body)

  res.sendStatus(StatusCodes.CREATED)
}

const updateSkillById = async (req: Request, res: Response) => {
  const { skillId } = req.params as z.infer<
    typeof skillValidator.updateSkillValidator
  >["params"]

  const body = req.body as z.infer<
    typeof skillValidator.updateSkillValidator
  >["body"]

  await skillService.updateSkill({ id: skillId }, body)

  res.sendStatus(StatusCodes.NO_CONTENT)
}

const addSkillOnRoleById = async (req: Request, res: Response) => {
  const { skillId } = req.params as z.infer<
    typeof skillValidator.addSkillOnRoleValidator
  >["params"]

  const body = req.body as z.infer<
    typeof skillValidator.addSkillOnRoleValidator
  >["body"]

  await skillService.addSkillOnRole({ skillId, roleId: body.roleId })

  res.sendStatus(StatusCodes.CREATED)
}

const addSkillOnProjectById = async (req: Request, res: Response) => {
  const { skillId } = req.params as z.infer<
    typeof skillValidator.addSkillOnProjectValidator
  >["params"]

  const body = req.body as z.infer<
    typeof skillValidator.addSkillOnProjectValidator
  >["body"]

  await skillService.addSkillOnProject({ skillId, projectId: body.projectId })

  res.sendStatus(StatusCodes.CREATED)
}

const addSkillOnUserByUserId = async (req: Request, res: Response) => {
  const { userId } = req.params as z.infer<
    typeof skillValidator.addSkillOnUserValidator
  >["params"]

  const body = req.body as z.infer<
    typeof skillValidator.addSkillOnUserValidator
  >["body"]

  await skillService.addSkillOnUser({ id: userId }, body, {
    userId: req.user!.userId,
    skillId: body.skillId,
  })

  res.sendStatus(StatusCodes.NO_CONTENT)
}

const addManySkillOnUserByUserId = async (req: Request, res: Response) => {
  const { userId } = req.params as z.infer<
    typeof skillValidator.addManySkillOnUserValidator
  >["params"]

  const body = req.body as z.infer<
    typeof skillValidator.addManySkillOnUserValidator
  >["body"]

  const promises = body.skills.map((element) =>
    skillService.addSkillOnUser({ id: userId }, element, {
      userId: req.user!.userId,
      skillId: element.skillId,
    })
  )

  await Promise.all(promises)

  res.sendStatus(StatusCodes.NO_CONTENT)
}

const changeSkillTypeById = async (req: Request, res: Response) => {
  const { skillId } = req.params as z.infer<
    typeof skillValidator.getSkillByIdValidator
  >["params"]

  await skillService.changeSkillType({ id: skillId })

  res.sendStatus(StatusCodes.NO_CONTENT)
}

const removeSkillOnRoleById = async (req: Request, res: Response) => {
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

  res.sendStatus(StatusCodes.NO_CONTENT)
}

const removeSkillOnProjectById = async (req: Request, res: Response) => {
  const { skillId } = req.params as z.infer<
    typeof skillValidator.removeSkillOnProjectValidator
  >["params"]

  const { projectId } = req.body as z.infer<
    typeof skillValidator.removeSkillOnProjectValidator
  >["body"]

  await skillService.removeSkillOnProject({ skillId, projectId })

  res.sendStatus(StatusCodes.NO_CONTENT)
}

const removeSkillOnUserByUserId = async (req: Request, res: Response) => {
  const body = req.body as z.infer<
    typeof skillValidator.removeSkillOnUserValidator
  >["body"]

  await skillService.removeSkillOnUser({
    userId: req.user!.userId,
    skillId: body.skillId,
  })

  res.sendStatus(StatusCodes.NO_CONTENT)
}

const removeManySkillOnUserByUserId = async (req: Request, res: Response) => {
  const body = req.body as z.infer<
    typeof skillValidator.removeManySkillOnUserValidator
  >["body"]

  const removals = body.skillIds.map((skill) => ({
    userId: req.user!.userId,
    skillId: skill,
  }))

  await skillService.removeManySkillOnUser(removals)

  res.sendStatus(StatusCodes.NO_CONTENT)
}

const deleteSkillById = async (req: Request, res: Response) => {
  const { skillId } = req.params as z.infer<
    typeof skillValidator.getSkillByIdValidator
  >["params"]

  await skillService.deleteSkillById({ id: skillId })

  res.sendStatus(StatusCodes.NO_CONTENT)
}

export const skillController = {
  getAllSkills,
  createSkill,
  updateSkillById,
  addSkillOnRoleById,
  addSkillOnProjectById,
  addSkillOnUserByUserId,
  addManySkillOnUserByUserId,
  changeSkillTypeById,
  removeSkillOnRoleById,
  removeSkillOnProjectById,
  removeSkillOnUserByUserId,
  removeManySkillOnUserByUserId,
  deleteSkillById,
}
