import express from "express"
import validator from "../../middleware/validator"
import {
  createProjectWeek,
  getWeekUser,
  sentProjectWeek,
  updateProjectWeek,
  projectWeekValidator,
} from "./projectWeek.validator"
import { projectWeekController } from "./projectWeek.controller"
import { authMiddleware } from "../../middleware/auth"
import { permissionMiddleware } from "../../middleware/permission"

export const projectWeekRouter = express.Router()

projectWeekRouter.get(
  "/projectWeek/:id",
  authMiddleware.verifyOrThrow,
  validator(getWeekUser),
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
  validator(createProjectWeek),
  (res, req) => {
    projectWeekController.createNewProjectWeek(res, req)
  }
)

projectWeekRouter.put(
  "/projectWeek/:id",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  validator(updateProjectWeek),
  (res, req) => {
    projectWeekController.updateExistingProjectWeek(res, req)
  }
)

projectWeekRouter.put(
  "/projectWeek/sent/:id/",
  authMiddleware.verifyOrThrow,
  validator(sentProjectWeek),

  (res, req) => {
    projectWeekController.SentWeek(res, req)
  }
)
