import express from "express"
import validator from "../../middleware/validator"
import { createProjectWeek, updateProjectWeek } from "./projectWeek.validator"
import { projectWeekController } from "./projectWeek.controller"
import { authMiddleware } from "../../middleware/auth"
import { permission } from "process"
import { permissionMiddleware } from "../../middleware/permission"

export const projectWeekRouter = express.Router()

projectWeekRouter.post(
  "/projectWeek",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  validator(createProjectWeek),
  (res, req) => {
    projectWeekController.createNewProjectWeek(res, req)
  }
)

projectWeekRouter.put(
  "/projectWeek/:id",
  validator(updateProjectWeek),
  (res, req) => {
    projectWeekController.updateExistingProjectWeek(res, req)
  }
)

projectWeekRouter.put(
  "/projectWeek/all/:id",
  validator(updateProjectWeek),
  (res, req) => {
    projectWeekController.SentWeek(res, req)
  }
)
