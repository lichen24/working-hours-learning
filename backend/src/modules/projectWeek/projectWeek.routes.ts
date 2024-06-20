import express from "express"
import { authMiddleware } from "../../middleware/auth"
import { permissionMiddleware } from "../../middleware/permission"
import validator from "../../middleware/validator"
import { projectWeekController } from "./projectWeek.controller"
import { projectWeekValidator } from "./projectWeek.validator"
import { projectWeekService } from "./projectWeek.service"

export const projectWeekRouter = express.Router()

/**
 * TODO: Check comments
 * TODO: Check routes
 * TODO: Use ID as params
 * TODO: Is something missing?
 */

//Get project week by user ID
projectWeekRouter.get(
  "/user/:userId",
  authMiddleware.verifyOrThrow,
  validator(projectWeekValidator.getWeeksByUserId),
  projectWeekController.listWeeksByUserId
)

//Get current work week
projectWeekRouter.get(
  "/",
  authMiddleware.verifyOrThrow,
  projectWeekController.listCurrentWeek
)

// Temporary route
projectWeekRouter.get(
  "/course/:courseId",
  authMiddleware.verifyOrThrow,
  validator(projectWeekValidator.getByCourseId),
  projectWeekController.listCourseWork
)

//Delete project week by week ID
projectWeekRouter.delete(
  "/week/:weekId",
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

//Update project week as Admin
projectWeekRouter.put(
  "/",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  validator(projectWeekValidator.updateProjectWeek),
  projectWeekController.updateExistingProjectWeek
)

//Sending the week (sent turns to true)
projectWeekRouter.put(
  "/week/:weekId",
  authMiddleware.verifyOrThrow,
  validator(projectWeekValidator.sentProjectWeek),
  projectWeekController.sendProjectWeek
)
