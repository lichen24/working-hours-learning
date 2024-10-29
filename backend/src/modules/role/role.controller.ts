import { Request, Response } from "express"
import { StatusCodes } from "http-status-codes"
import { z } from "zod"
import { RequestError } from "../../utils/errors"
import { roleService } from "./role.service"
import { roleValidator } from "./role.validator"

//Get all roles
const getAllRoles = async (req: Request, res: Response) => {
  const roles = await roleService.getAllRoles()
  res.status(StatusCodes.OK).json(roles)
}

//Get role by ID
const getRole = async (req: Request, res: Response) => {
  const { roleId } = req.params as z.infer<
    typeof roleValidator.getRoleValidator
  >["params"]

  const role = await roleService.getRoleById({ id: roleId })
  res.status(StatusCodes.OK).json(role)
}

//Create a role
const createRole = async (req: Request, res: Response) => {
  const body = req.body as z.infer<
    typeof roleValidator.createRoleValidator
  >["body"]

  await roleService.createRole(body)
  res.sendStatus(StatusCodes.CREATED)
}

//Update a Role
const updateRole = async (req: Request, res: Response) => {
  const { roleId } = req.params as z.infer<
    typeof roleValidator.updateRoleValidator
  >["params"]

  const body = req.body as z.infer<
    typeof roleValidator.updateRoleValidator
  >["body"]

  await roleService.updateRole({ id: roleId }, body)
  res.sendStatus(StatusCodes.OK)
}

// Update role on user
const addRoleOnUser = async (req: Request, res: Response) => {
  const { userId } = req.params as z.infer<
    typeof roleValidator.addRoleOnUserValidator
  >["params"]

  if ((await req.user?.userId) !== userId) {
    throw new RequestError(StatusCodes.UNAUTHORIZED, " Not allowed")
  }

  const body = req.body as z.infer<
    typeof roleValidator.addRoleOnUserValidator
  >["body"]

  await roleService.addRoleOnUser({ id: userId }, body, {
    userId: userId,
    roleId: body.role,
  })
  res.sendStatus(StatusCodes.OK)
}

// Remove role from user
const removeRoleOnUser = async (req: Request, res: Response) => {
  const { userId } = req.params as z.infer<
    typeof roleValidator.removeRoleOnUserValidator
  >["params"]

  if ((await req.user?.userId) !== userId) {
    throw new RequestError(StatusCodes.UNAUTHORIZED, " Not allowed")
  }

  const body = req.body as z.infer<
    typeof roleValidator.removeRoleOnUserValidator
  >["body"]

  await roleService.removeRoleOnUser(
    { id: userId },
    { userId: userId, roleId: body.role },
    body
  )
  res.sendStatus(StatusCodes.OK)
}

//Delete a role by ID
const deleteRole = async (req: Request, res: Response) => {
  const { roleId } = req.params as z.infer<
    typeof roleValidator.getRoleValidator
  >["params"]

  await roleService.deleteRole({ id: roleId })
  res.sendStatus(StatusCodes.OK)
}

export const roleController = {
  getAllRoles,
  getRole,
  createRole,
  updateRole,
  addRoleOnUser,
  removeRoleOnUser,
  deleteRole,
}
