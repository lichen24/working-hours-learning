import express from "express"
import validator from "../../middleware/validator"
import { ProjectWorkValidator } from "./projectWork.validator"
import { projectWorkController } from "./projectWork.controller"
import { authMiddleware } from "../../middleware/auth"

export const projectWorkRouter = express.Router()

/**
 * TODO: Check all routes that they work, possible errors
 * TODO: use ID as params in routes instead of body
 */

//Create project work
projectWorkRouter.post(
  "/",
  authMiddleware.verifyOrThrow,
  validator(ProjectWorkValidator.createProjectWork),
  projectWorkController.createNewProjectWork
)

//Update project work
projectWorkRouter.put(
  "/:id",
  validator(ProjectWorkValidator.updateProjectWork),
  projectWorkController.updateProjectWork
)

//Delete project work
projectWorkRouter.delete(
  "/:id",
  authMiddleware.verifyOrThrow,
  validator(ProjectWorkValidator.deleteProjectWork),
  projectWorkController.deleteProjectWork
)

//Get singular work
projectWorkRouter.get(
  "/",
  authMiddleware.verifyAndContinue,
  validator(ProjectWorkValidator.projectWorkGetById),
  projectWorkController.getProjectWork
)

//Get weeks work
projectWorkRouter.get(
  "/week/",
  authMiddleware.verifyOrThrow,
  validator(ProjectWorkValidator.projectWorkWeekGet),
  projectWorkController.getWeeksProjectWork
)

//Get week onsite
projectWorkRouter.get(
  "/week/on",
  authMiddleware.verifyOrThrow,
  validator(ProjectWorkValidator.projectWorkWeekGet),
  projectWorkController.getWeeksProjectWorkOnsite
)

//Get project work offsite
projectWorkRouter.get(
  "/week/off",
  authMiddleware.verifyOrThrow,
  validator(ProjectWorkValidator.projectWorkWeekGet),
  projectWorkController.getWeeksProjectWorkRemote
)

//Get courses work
projectWorkRouter.get(
  "/course/",
  authMiddleware.verifyOrThrow,
  validator(ProjectWorkValidator.getFullCourse),
  projectWorkController.ProjectHoursFromFullCourse
)

//Get courses work off site
projectWorkRouter.get(
  "/course/off",
  authMiddleware.verifyOrThrow,
  validator(ProjectWorkValidator.getFullCourse),
  projectWorkController.ProjectHoursFullCourseRemote
)

//Get courses work on site
projectWorkRouter.get(
  "/course/on",
  authMiddleware.verifyOrThrow,
  validator(ProjectWorkValidator.getFullCourse),
  projectWorkController.ProjectHoursFullCourseSite
)

//Get project work
projectWorkRouter.get(
  "/project/",
  authMiddleware.verifyOrThrow,
  validator(ProjectWorkValidator.getFullProject),
  projectWorkController.ProjectHoursFromFullProject
)

//Get project work off site
projectWorkRouter.get(
  "/project/off",
  authMiddleware.verifyOrThrow,
  validator(ProjectWorkValidator.getFullProject),
  projectWorkController.ProjectHoursFullProjectRemote
)

//Get project work on site
projectWorkRouter.get(
  "/course/on",
  authMiddleware.verifyOrThrow,
  validator(ProjectWorkValidator.getFullCourse),
  projectWorkController.ProjectHoursFullCourseSite
)
