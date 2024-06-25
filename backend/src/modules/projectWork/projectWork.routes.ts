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

//Get project work for a single week by ID
projectWorkRouter.get(
  "/week/:weekId",
  authMiddleware.verifyOrThrow,
  validator(projectWorkValidator.getProjectWorkByWeekId),
  projectWorkController.getProjectWorkInWeek
)

//Get work time per week by work type remote / onsite
projectWorkRouter.get(
  "/week/:weekId/:workType",
  authMiddleware.verifyOrThrow,
  validator(projectWorkValidator.getProjectWorkByWeekId),
  projectWorkController.getProjectWorkInWeek
)

//Get work time per course by course's ID
projectWorkRouter.get(
  "/course/:courseId/",
  authMiddleware.verifyOrThrow,
  validator(projectWorkValidator.getProjectWorkByCourseId),
  projectWorkController.getProjectWorkInCourse
)

//Get work time per course by work type remote / onsite
projectWorkRouter.get(
  "/course/:courseId/:workType",
  authMiddleware.verifyOrThrow,
  validator(projectWorkValidator.getProjectWorkByCourseId),
  projectWorkController.getProjectWorkInCourse
)

//Get work time per project by project's ID
projectWorkRouter.get(
  "/project/:projectId",
  authMiddleware.verifyOrThrow,
  validator(projectWorkValidator.getProjectWorkByProjectId),
  projectWorkController.getProjectWorkInProject
)

//Get work time per project by work type remote / onsite
projectWorkRouter.get(
  "/project/:projectId/:workType",
  authMiddleware.verifyOrThrow,
  validator(projectWorkValidator.getProjectWorkByProjectId),
  projectWorkController.getProjectWorkInProject
)
