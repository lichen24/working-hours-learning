import express from "express"
import { authMiddleware } from "../../middleware/auth"
import { permissionMiddleware } from "../../middleware/permission"
import validator from "../../middleware/validator"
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

// Delete a skill
skillRouter.delete(
  "/:skillId",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  validator(skillValidator.getSkillByIdValidator),
  skillController.deleteSkillById
)
