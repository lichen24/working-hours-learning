import express from "express"
import validator from "../../../middleware/validator"
import { ProjectWorkValidator } from "./projectWork.validator"
import { projectWorkController } from "./projectWork.controller"
import { authMiddleware } from "../../../middleware/auth"

export const projectWorkRouter = express.Router()

projectWorkRouter.post(
  "/",
  authMiddleware.verifyOrThrow,
  validator(ProjectWorkValidator.createProjectWork),
  (res, req) => {
    projectWorkController.createNewProjectWork(res, req)
  }
)

projectWorkRouter.put(
  "/",
  validator(ProjectWorkValidator.updateProjectWork),
  (res, req) => {
    projectWorkController.updateWork(res, req)
  }
)

projectWorkRouter.get(
  "/",
  authMiddleware.verifyAndContinue,
  validator(ProjectWorkValidator.projectworkgetById),
  (res, req) => {
    projectWorkController.getProjectWork(res, req)
  }
)

projectWorkRouter.get(
  "/week/",
  authMiddleware.verifyOrThrow,
  validator(ProjectWorkValidator.projectWorkWeekGet),
  (res, req) => {
    projectWorkController.getWeeksProjectWork(res, req)
  }
)

projectWorkRouter.get(
  "/",
  authMiddleware.verifyOrThrow,
  validator(ProjectWorkValidator.getFullCourse),
  (res, req) => {
    projectWorkController.ProjectHoursFromFullCourse(res, req)
  }
)

projectWorkRouter.delete(
  "/",
  authMiddleware.verifyOrThrow,
  validator(ProjectWorkValidator.projectworkgetById),
  (res, req) => {
    projectWorkController.ProjectWorkRemove(res, req)
  }
)

projectWorkRouter.get(
  "/course/",
  authMiddleware.verifyOrThrow,
  validator(ProjectWorkValidator.getFullCourse),
  (res, req) => {
    projectWorkController.ProjectHoursFromFullCourse(res, req)
  }
)
projectWorkRouter.get(
  "/course/off",
  authMiddleware.verifyOrThrow,
  validator(ProjectWorkValidator.getFullCourse),
  (res, req) => {
    projectWorkController.ProjectHoursFullCourseRemote(res, req)
  }
)

projectWorkRouter.get(
  "/course/on",
  authMiddleware.verifyOrThrow,
  validator(ProjectWorkValidator.getFullCourse),
  (res, req) => {
    projectWorkController.ProjectHoursFullCourseSite(res, req)
  }
)
