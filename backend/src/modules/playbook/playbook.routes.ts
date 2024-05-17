import express from "express";
import { createPlaybook } from "./playbook.validator";
import { playbookController } from "./playbook.controller";

export const playbookRouter = express.Router();

playbookRouter.post("/playbook", playbookController.createNewPlaybookEntry)
playbookRouter.get("/playbook", playbookController.listPlaybooks)