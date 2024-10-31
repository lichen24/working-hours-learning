import express from "express"
import { authMiddleware } from "../../middleware/auth"
import { permissionMiddleware } from "../../middleware/permission"
import validator from "../../middleware/validator"
import { projectWeekController } from "./project-week.controller"
import { projectWeekValidator } from "./project-week.validator"

export const projectWeekRouter = express.Router()

//Create project week
projectWeekRouter.post(
  "/",
  authMiddleware.verifyOrThrow,
  validator(projectWeekValidator.createProjectWeek),
  projectWeekController.createNewProjectWeek
)

//Sending the week (sent turns to true)
projectWeekRouter.put(
  "/week/:weekId",
  authMiddleware.verifyOrThrow,
  validator(projectWeekValidator.sentProjectWeek),
  projectWeekController.sendProjectWeek
)

//Update project week as Admin
projectWeekRouter.put(
  "/:weekId",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  validator(projectWeekValidator.updateProjectWeek),
  projectWeekController.updateExistingProjectWeek
)

//Delete project week by week's ID
projectWeekRouter.delete(
  "/week/:weekId",
  authMiddleware.verifyOrThrow,
  validator(projectWeekValidator.deleteProjectWeek),
  projectWeekController.deleteWeek
)

//Get current work week
projectWeekRouter.get(
  "/",
  authMiddleware.verifyOrThrow,
  projectWeekController.listCurrentWeek
)

//Get project week by user's ID
projectWeekRouter.get(
  "/user/:userId",
  authMiddleware.verifyOrThrow,
  validator(projectWeekValidator.getWeeksByUserId),
  projectWeekController.listWeeksByUserId
)

//Get project weeks by course's ID
projectWeekRouter.get(
  "/course/:courseId",
  authMiddleware.verifyOrThrow,
  validator(projectWeekValidator.getByCourseId),
  projectWeekController.listCourseWork
)
