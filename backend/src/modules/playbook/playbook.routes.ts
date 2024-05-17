import express from "express";
import { playbookController } from "./playbook.controller";

export const playbookRouter = express.Router();

playbookRouter.post("/playbook", playbookController.createNewPlaybookEntry);
playbookRouter.get("/playbook", playbookController.listPlaybooks);
playbookRouter.get("/playbook/:id", playbookController.listOnePlaybookById);
