import { validator } from "@/middleware/validator"
import express from "express"
import { authMiddleware } from "../../middleware/auth"
import { permissionMiddleware } from "../../middleware/permission"
import { skillController } from "./skill.controller"
import { skillValidator } from "./skill.validator"

export const skillRouter = express.Router()

// Get all skills
skillRouter.get("/", authMiddleware.verifyOrThrow, skillController.getAllSkills)

// Create a new skill
skillRouter.post(
  "/",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  validator(skillValidator.createSkillValidator),
  skillController.createSkill
)

// add skill on role
skillRouter.post(
  "/:skillId/add",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  validator(skillValidator.addSkillOnRoleValidator),
  skillController.addSkillOnRole
)

// add skill on project
skillRouter.post(
  "/:skillId/add-on-project",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  validator(skillValidator.addSkillOnProjectValidator),
  skillController.addSkillOnProject
)

//add skill on user
skillRouter.put(
  "/:userId/add",
  authMiddleware.verifyOrThrow,
  validator(skillValidator.addSkillOnUserValidator),
  skillController.addSkillOnUser
)

// change skill type
skillRouter.put(
  "/:skillId/change-type",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  validator(skillValidator.getSkillByIdValidator),
  skillController.changeSkillType
)

// remove skill from role
skillRouter.delete(
  "/:skillId/remove",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  validator(skillValidator.removeSkillOnRoleValidator),
  skillController.removeSkillOnRole
)

// remove skill from project
skillRouter.delete(
  "/:skillId/remove-from-project",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  validator(skillValidator.removeSkillOnProjectValidator),
  skillController.removeSkillOnProject
)

//remove skill from user
skillRouter.delete(
  "/:userId/remove",
  authMiddleware.verifyOrThrow,
  validator(skillValidator.removeSkillOnUserValidator),
  skillController.removeSkillOnUser
)

// Delete a skill
skillRouter.delete(
  "/:skillId",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  validator(skillValidator.getSkillByIdValidator),
  skillController.deleteSkillById
)
