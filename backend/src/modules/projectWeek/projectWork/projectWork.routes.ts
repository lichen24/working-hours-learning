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
  projectWorkController.createNewProjectWork
)

projectWorkRouter.put(
  "/",
  validator(ProjectWorkValidator.updateProjectWork),
  projectWorkController.updateWork
)

projectWorkRouter.get(
  "/",
  authMiddleware.verifyAndContinue,
  validator(ProjectWorkValidator.projectworkgetById),
  projectWorkController.getProjectWork
)

projectWorkRouter.get(
  "/week/",
  authMiddleware.verifyOrThrow,
  validator(ProjectWorkValidator.projectWorkWeekGet),
  projectWorkController.getWeeksProjectWork
)

projectWorkRouter.get(
  "/",
  authMiddleware.verifyOrThrow,
  validator(ProjectWorkValidator.getFullCourse),
  projectWorkController.ProjectHoursFromFullCourse
)

projectWorkRouter.delete(
  "/",
  authMiddleware.verifyOrThrow,
  validator(ProjectWorkValidator.projectworkgetById),
  projectWorkController.ProjectWorkRemove
)

projectWorkRouter.get(
  "/course/",
  authMiddleware.verifyOrThrow,
  validator(ProjectWorkValidator.getFullCourse),
  projectWorkController.ProjectHoursFromFullCourse
)
projectWorkRouter.get(
  "/course/off",
  authMiddleware.verifyOrThrow,
  validator(ProjectWorkValidator.getFullCourse),
  projectWorkController.ProjectHoursFullCourseRemote
)

projectWorkRouter.get(
  "/course/on",
  authMiddleware.verifyOrThrow,
  validator(ProjectWorkValidator.getFullCourse),
  projectWorkController.ProjectHoursFullCourseSite
)
