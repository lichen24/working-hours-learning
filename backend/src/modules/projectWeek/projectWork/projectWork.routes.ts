import express from "express"
import validator from "../../../middleware/validator"
import { ProjectWorkValidator } from "./projectWork.validator"
import { projectWorkController } from "./projectWork.controller"
import { authMiddleware } from "../../../middleware/auth"

export const projectWorkRouter = express.Router()

projectWorkRouter.post(
  "/:id",
  authMiddleware.verifyOrThrow,
  validator(ProjectWorkValidator.createProjectWork),
  (res, req) => {
    projectWorkController.createNewProjectWork(res, req)
  }
)

projectWorkRouter.put(
  "/:id",
  validator(ProjectWorkValidator.updateProjectWork),
  (res, req) => {
    projectWorkController.sentExistingProjectWork(res, req)
  }
)

projectWorkRouter.get(
  "/:id",
  authMiddleware.verifyAndContinue,
  validator(ProjectWorkValidator.projectworkgetById),
  (res, req) => {
    projectWorkController.getProjectWork(res, req)
  }
)

projectWorkRouter.get(
  "/week/:id",
  authMiddleware.verifyOrThrow,
  validator(ProjectWorkValidator.projectWorkWeekGet),
  (res, req) => {
    projectWorkController.getWeeksProjectWork(res, req)
  }
)

projectWorkRouter.get(
  "/:id",
  authMiddleware.verifyOrThrow,
  validator(ProjectWorkValidator.getFullCourse),
  (res, req) => {
    projectWorkController.ProjectHoursFromFullCourse(res, req)
  }
)

projectWorkRouter.delete(
  "/:id",
  authMiddleware.verifyOrThrow,
  validator(ProjectWorkValidator.projectworkgetById),
  (res, req) => {
    projectWorkController.ProjectWorkRemove(res, req)
  }
)

projectWorkRouter.get(
  "course/:id/",
  authMiddleware.verifyOrThrow,
  validator(ProjectWorkValidator.getFullCourse),
  (res, req) => {
    projectWorkController.ProjectHoursFromFullCourse(res, req)
  }
)
projectWorkRouter.get(
  "course/:id/off",
  authMiddleware.verifyOrThrow,
  validator(ProjectWorkValidator.getFullCourse),
  (res, req) => {
    projectWorkController.ProjectHoursFullCourseRemote(res, req)
  }
)

projectWorkRouter.get(
  "course/:id/on",
  authMiddleware.verifyOrThrow,
  validator(ProjectWorkValidator.getFullCourse),
  (res, req) => {
    projectWorkController.ProjectHoursFullCourseSite(res, req)
  }
)
