import express from "express"
import { playbookController } from "./playbook.controller"
import { createPlaybook } from "./playbook.validator"
import validator from "../../middleware/validator"

export const playbookRouter = express.Router()

//POST for playbook entries
playbookRouter.post(
  "/",
  validator(createPlaybook),
  playbookController.createNewPlaybookEntry
)
//GET for all playbooks
playbookRouter.get("/", playbookController.listPlaybooks)
//GET for playbooks by ID
playbookRouter.get("/:id", playbookController.listOnePlaybookById)

playbookRouter.delete("/delete/:id", playbookController.deletePlaybookById)
