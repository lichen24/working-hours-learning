import { Request, Response } from "express"
import { StatusCodes } from "http-status-codes"
import { z } from "zod"
import { RequestError } from "../../utils/errors"
import { roleService } from "./role.service"
import { roleValidator } from "./role.validator"

const getAllRoles = async (req: Request, res: Response) => {
  const query = req.query as z.infer<
    typeof roleValidator.getPaginatedRolesValidator
  >["query"]
  const result = await roleService.getAllRoles(query)
  const roleData = result.data.map((role) => ({
    id: role.id,
    name: role.name,
    type: role.type,
    skills: role.rolesOnSkills?.map(({ skill }) => ({
      id: skill.id,
      name: skill.name,
    })),
  }))
  const roles = { data: roleData, count: result.count }
  res.status(StatusCodes.OK).json(roles)
}

const getAllRoleTypes = async (_: Request, res: Response) => {
  const roleTypes = await roleService.getAllRoleTypes()

  res.status(StatusCodes.OK).json(roleTypes)
}

const getRoleById = async (req: Request, res: Response) => {
  const { roleId } = req.params as z.infer<
    typeof roleValidator.getRoleValidator
  >["params"]

  const role = await roleService.getRoleById({ id: roleId })

  res.status(StatusCodes.OK).json(role)
}

const createRoleType = async (req: Request, res: Response) => {
  const { name } = req.body as z.infer<
    typeof roleValidator.createRoleTypeValidator
  >["body"]

  await roleService.createRoleType({ name })

  res.sendStatus(StatusCodes.CREATED)
}

const createRole = async (req: Request, res: Response) => {
  const body = req.body as z.infer<
    typeof roleValidator.createRoleValidator
  >["body"]

  await roleService.createRole(body)

  res.sendStatus(StatusCodes.CREATED)
}

const updateRoleById = async (req: Request, res: Response) => {
  const { roleId } = req.params as z.infer<
    typeof roleValidator.updateRoleValidator
  >["params"]

  const body = req.body as z.infer<
    typeof roleValidator.updateRoleValidator
  >["body"]

  await roleService.updateRole({ id: roleId }, body)

  res.sendStatus(StatusCodes.NO_CONTENT)
}

const addRoleOnUserByUserId = async (req: Request, res: Response) => {
  const { userId } = req.params as z.infer<
    typeof roleValidator.addRoleOnUserValidator
  >["params"]

  if (req.user?.userId !== userId) {
    throw new RequestError(StatusCodes.UNAUTHORIZED, "Insufficient permissions")
  }

  const body = req.body as z.infer<
    typeof roleValidator.addRoleOnUserValidator
  >["body"]

  await roleService.addRoleOnUser({ id: userId }, body, {
    userId: userId,
    roleId: body.role,
  })

  res.sendStatus(StatusCodes.NO_CONTENT)
}

const removeRoleOnUserByUserId = async (req: Request, res: Response) => {
  const params = req.params as z.infer<
    typeof roleValidator.removeRoleOnUserValidator
  >["params"]

  if (req.user?.userId !== params.userId) {
    throw new RequestError(StatusCodes.UNAUTHORIZED, "Insufficient permissions")
  }

  const body = req.body as z.infer<
    typeof roleValidator.removeRoleOnUserValidator
  >["body"]

  await roleService.removeRoleOnUser({
    userId: params.userId,
    roleId: body.role,
  })

  res.sendStatus(StatusCodes.NO_CONTENT)
}

const deleteRoleById = async (req: Request, res: Response) => {
  const { roleId } = req.params as z.infer<
    typeof roleValidator.getRoleValidator
  >["params"]

  await roleService.deleteRole({ id: roleId })

  res.sendStatus(StatusCodes.NO_CONTENT)
}

const deleteRoleType = async (req: Request, res: Response) => {
  const { name } = req.params as z.infer<
    typeof roleValidator.deleteRoleTypeValidator
  >["params"]

  await roleService.deleteRoleType({ name })
  res.sendStatus(StatusCodes.NO_CONTENT)
}

export const roleController = {
  getAllRoles,
  getAllRoleTypes,
  getRoleById,
  createRoleType,
  createRole,
  updateRoleById,
  addRoleOnUserByUserId,
  removeRoleOnUserByUserId,
  deleteRoleById,
  deleteRoleType,
}
