import express from "express"
import { authMiddleware } from "../../middleware/auth"
import { permissionMiddleware } from "../../middleware/permission"
import { validator } from "../../middleware/validator"
import { skillController } from "./skill.controller"
import { skillValidator } from "./skill.validator"

export const skillRouter = express.Router()

// Fetch all skills
skillRouter.get(
  "/",
  authMiddleware.verifyOrThrow,
  validator(skillValidator.getPaginatedSkillsValidator),
  skillController.getAllSkills
)

// Create a new skill
skillRouter.post(
  "/",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  validator(skillValidator.createSkillValidator),
  skillController.createSkill
)

// Add a skill to a role by skill ID
skillRouter.post(
  "/:skillId/add",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  validator(skillValidator.addSkillOnRoleValidator),
  skillController.addSkillOnRoleById
)

// Add a skill to a project by skill ID
skillRouter.post(
  "/:skillId/add-on-project",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  validator(skillValidator.addSkillOnProjectValidator),
  skillController.addSkillOnProjectById
)

// Update a skill by ID
skillRouter.put(
  "/:skillId",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  validator(skillValidator.updateSkillValidator),
  skillController.updateSkillById
)

// Add a skill to a user by user ID
skillRouter.put(
  "/:userId/",
  authMiddleware.verifyOrThrow,
  validator(skillValidator.addSkillOnUserValidator),
  skillController.addSkillOnUserByUserId
)

// Add many skills to a user by user ID
skillRouter.put(
  "/:userId/many",
  authMiddleware.verifyOrThrow,
  validator(skillValidator.addManySkillOnUserValidator),
  skillController.addManySkillOnUserByUserId
)

// Change the type of a skill by skill ID
skillRouter.put(
  "/:skillId/change-type",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  validator(skillValidator.getSkillByIdValidator),
  skillController.changeSkillTypeById
)

// Remove a skill from a role by skill ID
skillRouter.delete(
  "/remove-from-role/:skillId/",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  validator(skillValidator.removeSkillOnRoleValidator),
  skillController.removeSkillOnRoleById
)

// Remove a skill from a project by skill ID
skillRouter.delete(
  "/remove-from-project/:skillId",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  validator(skillValidator.removeSkillOnProjectValidator),
  skillController.removeSkillOnProjectById
)

// Remove a skill from a user by user ID
skillRouter.delete(
  "/remove-from-user/:userId/",
  authMiddleware.verifyOrThrow,
  validator(skillValidator.removeSkillOnUserValidator),
  skillController.removeSkillOnUserByUserId
)

// Remove many skills from a user by user ID
skillRouter.delete(
  "/remove-from-user/:userId/many",
  authMiddleware.verifyOrThrow,
  validator(skillValidator.removeManySkillOnUserValidator),
  skillController.removeManySkillOnUserByUserId
)

// Delete a skill by ID
skillRouter.delete(
  "/:skillId",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  validator(skillValidator.getSkillByIdValidator),
  skillController.deleteSkillById
)
