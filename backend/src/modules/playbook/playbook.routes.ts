import express from "express";
import { playbookController } from "./playbook.controller";

export const playbookRouter = express.Router();

//POST for playbook entries
playbookRouter.post("/playbook", playbookController.createNewPlaybookEntry);
//GET for all playbooks
playbookRouter.get("/playbook", playbookController.listPlaybooks);
//GET for playbooks by ID
playbookRouter.get("/playbook/:id", playbookController.listOnePlaybookById);
