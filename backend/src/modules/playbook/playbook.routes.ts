import express from "express"
import { playbookController } from "./playbook.controller"
import { playbookValidator } from "./playbook.validator"
import validator from "../../middleware/validator"
import { authMiddleware } from "../../middleware/auth"
import { permissionMiddleware } from "../../middleware/permission"

export const playbookRouter = express.Router()

// Create a new playbook entry
playbookRouter.post(
  "/",
  authMiddleware.verifyOrThrow,
  validator(playbookValidator.createPlaybook),
  playbookController.createNewPlaybookEntry
)

// Update playbook as admin
playbookRouter.put(
  "/student/:studentId",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  validator(playbookValidator.putPlaybookByStudentId),
  playbookController.updatePlaybookByStudentId
)

// Delete a playbook by its ID
playbookRouter.delete(
  "/:id",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  validator(playbookValidator.deletePlaybookById),
  playbookController.deletePlaybookById
)

// Get all playbooks
playbookRouter.get(
  "/",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  playbookController.listPlaybooks
)

// Get a playbook by its ID
playbookRouter.get(
  "/:id",
  authMiddleware.verifyOrThrow,
  validator(playbookValidator.getPlaybookById),
  playbookController.listOnePlaybookById
)

// Get a playbook by student's ID
playbookRouter.get(
  "/student/:studentId",
  authMiddleware.verifyOrThrow,
  validator(playbookValidator.getPlaybookByStudentId),
  permissionMiddleware.isAdmin,
  playbookController.listPlayBookByStudentId
)

// Get a playbook by course's ID
playbookRouter.get(
  "/course/:courseId",
  authMiddleware.verifyOrThrow,
  validator(playbookValidator.getPlaybookByCourseId),
  playbookController.listPlayBooksByCourseId
)
