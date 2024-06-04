import express from "express"
import validator from "../../middleware/validator"
import { projectWeekValidator } from "./projectWeek.validator"
import { projectWeekController } from "./projectWeek.controller"
import { authMiddleware } from "../../middleware/auth"
import { permissionMiddleware } from "../../middleware/permission"

export const projectWeekRouter = express.Router()

projectWeekRouter.get(
  "/projectWeek/:id",
  authMiddleware.verifyOrThrow,
  validator(projectWeekValidator.getWeekUser),
  (res, req) => {
    projectWeekController.getUserWeeks(res, req)
  }
)

projectWeekRouter.delete(
  "/projectWeek/:id",
  authMiddleware.verifyOrThrow,
  validator(projectWeekValidator.deleteProjectWeek),
  (res, req) => {
    projectWeekController.deleteWeek(res, req)
  }
)

projectWeekRouter.post(
  "/projectWeek/:id",
  authMiddleware.verifyOrThrow,
  validator(projectWeekValidator.createProjectWeek),
  (res, req) => {
    projectWeekController.createNewProjectWeek(res, req)
  }
)

projectWeekRouter.put(
  "/projectWeek/:id",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  validator(projectWeekValidator.updateProjectWeek),
  (res, req) => {
    projectWeekController.updateExistingProjectWeek(res, req)
  }
)

projectWeekRouter.put(
  "/projectWeek/sent/:id/",
  authMiddleware.verifyOrThrow,
  validator(projectWeekValidator.sentProjectWeek),

  (res, req) => {
    projectWeekController.SentWeek(res, req)
  }
)

projectWeekRouter.delete(
  "/projectWeek/:id",
  authMiddleware.verifyOrThrow,
  validator(projectWeekValidator.deleteProjectWeek),
  (res, req) => {
    projectWeekController.deleteWeek(res, req)
  }
)
