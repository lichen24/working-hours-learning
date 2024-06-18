import express from "express"
import { authMiddleware } from "../../middleware/auth"
import { permissionMiddleware } from "../../middleware/permission"
import validator from "../../middleware/validator"
import { projectWeekController } from "./projectWeek.controller"
import { projectWeekValidator } from "./projectWeek.validator"

export const projectWeekRouter = express.Router()

/**
 * TODO: Check comments
 * TODO: Check routes
 * TODO: Use ID as params
 * TODO: Is somenthing missing?
 */

//Get project week
projectWeekRouter.get(
  "/:userId",
  authMiddleware.verifyOrThrow,
  validator(projectWeekValidator.getWeeksByUserId),
  projectWeekController.listWeeksByUserId
)

//Delete project week
projectWeekRouter.delete(
  "/:weekId",
  authMiddleware.verifyOrThrow,
  validator(projectWeekValidator.deleteProjectWeek),
  projectWeekController.deleteWeek
)

//Create project week
projectWeekRouter.post(
  "/",
  authMiddleware.verifyOrThrow,
  validator(projectWeekValidator.createProjectWeek),
  projectWeekController.createNewProjectWeek
)

//Must be admin -> Verifies project week
projectWeekRouter.put(
  "/",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  validator(projectWeekValidator.updateProjectWeek),
  projectWeekController.updateExistingProjectWeek
)

//Sends week for admin review
projectWeekRouter.put(
  "/sent/:weekId",
  authMiddleware.verifyOrThrow,
  validator(projectWeekValidator.sentProjectWeek),
  projectWeekController.sendProjectWeek
)
