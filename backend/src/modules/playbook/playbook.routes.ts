import express from "express"
import { playbookController } from "./playbook.controller"
import { playbookValidator } from "./playbook.validator"
import validator from "../../middleware/validator"
import { authMiddleware } from "../../middleware/auth"
import { permissionMiddleware } from "../../middleware/permission"

export const playbookRouter = express.Router()

//Route for creating a new playbook entry from POST requests
playbookRouter.post(
  "/",
  authMiddleware.verifyOrThrow,
  validator(playbookValidator.createPlaybook),
  playbookController.createNewPlaybookEntry
)

//Route for updating playbook as admin
playbookRouter.put(
  "/student/:studentId",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  validator(playbookValidator.putPlaybookByStudentId),
  playbookController.updatePlaybookByStudentId
)

//Route for deleting a playbook by its ID from DELETE requests
playbookRouter.delete(
  "/:id",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  validator(playbookValidator.deletePlaybookById),
  playbookController.deletePlaybookById
)

//Route for fetching all playbooks from GET requests
playbookRouter.get(
  "/",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  playbookController.listPlaybooks
)

//Route for fetching a playbook by its ID from GET requests
playbookRouter.get(
  "/:id",
  authMiddleware.verifyOrThrow,
  validator(playbookValidator.getPlaybookById),
  playbookController.listOnePlaybookById
)

//Route for fetching a playbook by student's ID
playbookRouter.get(
  "/student/:studentId",
  authMiddleware.verifyOrThrow,
  validator(playbookValidator.getPlaybookByStudentId),
  permissionMiddleware.isAdmin,
  playbookController.listPlayBookByStudentId
)

//Route for fetching a playbook by course's ID
playbookRouter.get(
  "/course/:courseId",
  authMiddleware.verifyOrThrow,
  validator(playbookValidator.getPlaybookByCourseId),
  playbookController.listPlayBooksByCourseId
)
