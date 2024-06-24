import express from "express"
import validator from "../../middleware/validator"
import { projectWorkValidator } from "./projectWork.validator"
import { projectWorkController } from "./projectWork.controller"
import { authMiddleware } from "../../middleware/auth"
import { permissionMiddleware } from "../../middleware/permission"

export const projectWorkRouter = express.Router()

/**
 * TODO: Check all routes that they work, possible errors
 * TODO: use ID as params in routes instead of body
 */

//Create project work
projectWorkRouter.post(
  "/",
  authMiddleware.verifyOrThrow,
  validator(projectWorkValidator.createProjectWork),
  projectWorkController.createNewProjectWork
)

//Update project work
projectWorkRouter.put(
  "/:id",
  validator(projectWorkValidator.updateProjectWork),
  projectWorkController.updateProjectWork
)

//Delete project work
projectWorkRouter.delete(
  "/:id",
  authMiddleware.verifyOrThrow,
  validator(projectWorkValidator.getProjectWorkById),
  projectWorkController.deleteProjectWork
)

//Approve project work as admin
projectWorkRouter.put(
  "/admin/:id",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  validator(projectWorkValidator.updateProjectWorkAdmin),
  projectWorkController.approveProjectWork
)

//Get singular work
projectWorkRouter.get(
  "/:id",
  authMiddleware.verifyAndContinue,
  validator(projectWorkValidator.getProjectWorkById),
  projectWorkController.getProjectWork
)

//Get weeks work
projectWorkRouter.get(
  "/week/",
  authMiddleware.verifyOrThrow,
  validator(projectWorkValidator.projectWorkWeekGet),
  projectWorkController.getWeeksProjectWork
)

//Get week onsite
projectWorkRouter.get(
  "/week/on",
  authMiddleware.verifyOrThrow,
  validator(projectWorkValidator.projectWorkWeekGet),
  projectWorkController.getWeeksProjectWorkOnsite
)

//Get project work offsite
projectWorkRouter.get(
  "/week/off",
  authMiddleware.verifyOrThrow,
  validator(projectWorkValidator.projectWorkWeekGet),
  projectWorkController.getWeeksProjectWorkRemote
)

//Get courses work
projectWorkRouter.get(
  "/course/:courseId",
  authMiddleware.verifyOrThrow,
  validator(projectWorkValidator.getWorkHoursInCourse),
  projectWorkController.getProjectWorkInCourse
)

//Get courses work off site
/*
projectWorkRouter.get(
  "/course/off",
  authMiddleware.verifyOrThrow,
  validator(projectWorkValidator.getFullCourse),
  projectWorkController.ProjectHoursFullCourseRemote
)

//Get courses work on site
projectWorkRouter.get(
  "/course/on",
  authMiddleware.verifyOrThrow,
  validator(projectWorkValidator.getFullCourse),
  projectWorkController.ProjectHoursFullCourseSite
)
*/
//Get project work
projectWorkRouter.get(
  "/project/",
  authMiddleware.verifyOrThrow,
  validator(projectWorkValidator.getFullProject),
  projectWorkController.ProjectHoursFromFullProject
)

//Get project work off site
projectWorkRouter.get(
  "/project/off",
  authMiddleware.verifyOrThrow,
  validator(projectWorkValidator.getFullProject),
  projectWorkController.ProjectHoursFullProjectRemote
)

//Get project work on site
/*
projectWorkRouter.get(
  "/course/on",
  authMiddleware.verifyOrThrow,
  validator(projectWorkValidator.getFullCourse),
  projectWorkController.ProjectHoursFullCourseSite
)
*/