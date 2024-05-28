import express from "express"
import { playbookController } from "./playbook.controller"
import { createPlaybook } from "./playbook.validator"
import validator from "../../middleware/validator"
import { authMiddleware } from "../../middleware/auth"

export const playbookRouter = express.Router()

//POST for playbook entries
playbookRouter.post(
  "/",
  authMiddleware.verifyOrThrow,
  validator(createPlaybook),
  playbookController.createNewPlaybookEntry
)
//GET for all playbooks
playbookRouter.get(
  "/",
  authMiddleware.verifyOrThrow,
  playbookController.listPlaybooks
)
//GET for playbooks by ID
playbookRouter.get(
  "/:id",
  authMiddleware.verifyOrThrow,
  playbookController.listOnePlaybookById
)

playbookRouter.delete(
  "/delete/:id",
  authMiddleware.verifyOrThrow,
  playbookController.deletePlaybookById
)
