import express from "express"
import validator from "../../../middleware/validator"
import { ProjectWorkValidator } from "./projectWork.validator"
import { projectWorkController } from "./projectWork.controller"
import { authMiddleware } from "../../../middleware/auth"

export const projectWorkRouter = express.Router()

projectWorkRouter.post(
  "/projectWork/:id",
  authMiddleware.verifyOrThrow,
  validator(ProjectWorkValidator.createProjectWork),
  (res, req) => {
    projectWorkController.createNewProjectWork(res, req)
  }
)

projectWorkRouter.put(
  "/projectWork/:id",
  validator(ProjectWorkValidator.updateProjectWork),
  (res, req) => {
    projectWorkController.sentExistingProjectWork(res, req)
  }
)

projectWorkRouter.get(
  "/projectWork/:id",
  authMiddleware.verifyAndContinue,
  validator(ProjectWorkValidator.projectworkgetById),
  (res, req) => {
    projectWorkController.getProjectWork(res, req)
  }
)

projectWorkRouter.get(
  "/projectWork/week/:id",
  authMiddleware.verifyOrThrow,
  validator(ProjectWorkValidator.projectWorkWeekGet),
  (res, req) => {
    projectWorkController.getWeeksProjectWork(res, req)
  }
)

projectWorkRouter.get(
  "/projectWork/course/:id",
  authMiddleware.verifyOrThrow,
  validator(ProjectWorkValidator.getFullCourse),
  (res, req) => {
    projectWorkController.ProjectHoursFromFullCourse(res, req)
  }
)

projectWorkRouter.delete(
  "/projectWork/:id",
  authMiddleware.verifyOrThrow,
  validator(ProjectWorkValidator.projectworkgetById),
  (res, req) => {
    projectWorkController.ProjectWorkRemove(res, req)
  }
)
