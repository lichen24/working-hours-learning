import { validator } from "@/middleware/validator"
import express from "express"
import { authMiddleware } from "../../middleware/auth"
import { permissionMiddleware } from "../../middleware/permission"
import { playbookController } from "./playbook.controller"
import { playbookValidator } from "./playbook.validator"

export const playbookRouter = express.Router()

// TODO: Change list into GET

// Get all playbooks
playbookRouter.get(
  "/",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  playbookController.listPlaybooks
)

// Get a playbook by its ID
playbookRouter.get(
  "/:playbookId",
  authMiddleware.verifyOrThrow,
  validator(playbookValidator.getPlaybookByIdValidator),
  playbookController.listOnePlaybookById
)

// Get a playbook by student's ID
playbookRouter.get(
  "/student/:studentId",
  authMiddleware.verifyOrThrow,
  validator(playbookValidator.getPlaybookByStudentIdValidator),
  permissionMiddleware.isAdmin,
  playbookController.listPlayBookByStudentId
)

// Get a playbook by course's ID
// TODO: This needs admin+ permission?
playbookRouter.get(
  "/course/:courseId",
  authMiddleware.verifyOrThrow,
  validator(playbookValidator.getPlaybookByCourseIdValidator),
  playbookController.listPlayBooksByCourseId
)

// Create a new playbook entry
playbookRouter.post(
  "/",
  authMiddleware.verifyOrThrow,
  validator(playbookValidator.createPlaybookValidator),
  playbookController.createNewPlaybookEntry
)

// Update playbook as admin
playbookRouter.put(
  "/:playbookId",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  validator(playbookValidator.updatePlaybookByIdValidator),
  playbookController.updatePlaybookById
)

// Delete a playbook by its ID
playbookRouter.delete(
  "/:playbookId",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  validator(playbookValidator.getPlaybookByIdValidator),
  playbookController.deletePlaybookById
)
