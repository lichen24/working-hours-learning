import express from "express"
import { authMiddleware } from "../../middleware/auth"
import { permissionMiddleware } from "../../middleware/permission"
import validator from "../../middleware/validator"
import { projectWeekController } from "./projectWeek.controller"
import { projectWeekValidator } from "./projectWeek.validator"

export const projectWeekRouter = express.Router()

projectWeekRouter.get(
  "/",
  authMiddleware.verifyOrThrow,
  validator(projectWeekValidator.getWeekUser),
  projectWeekController.getUserWeeks
)

projectWeekRouter.delete(
  "/",
  authMiddleware.verifyOrThrow,
  validator(projectWeekValidator.deleteProjectWeek),
  projectWeekController.deleteWeek
)

projectWeekRouter.post(
  "/",
  authMiddleware.verifyOrThrow,
  validator(projectWeekValidator.createProjectWeek),
  projectWeekController.createNewProjectWeek
)

//Must be admin
projectWeekRouter.put(
  "/",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  validator(projectWeekValidator.updateProjectWeek),
  projectWeekController.updateExistingProjectWeek
)

//Sends week for admin review
projectWeekRouter.put(
  "/sent/",
  authMiddleware.verifyOrThrow,
  validator(projectWeekValidator.sentProjectWeek),
  projectWeekController.SentWeek
)

projectWeekRouter.delete(
  "/",
  authMiddleware.verifyOrThrow,
  validator(projectWeekValidator.deleteProjectWeek),
  projectWeekController.deleteWeek
)
