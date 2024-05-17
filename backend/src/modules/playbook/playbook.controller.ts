import { NextFunction, Request, Response } from "express";
import { z } from "zod";
import playbookService from "./playbook.service";
import { createPlaybook } from "./playbook.validator";

const createNewPlaybookEntry = async ( req: Request, res: Response, next: NextFunction) => {
  try {
    console.log("Controller received body: ", req.body);
    const body = req.body as z.infer<typeof createPlaybook>
    await playbookService.create(body);
    res.status(201).send("Created");
  } catch (error) {
    next(error);
  }
}

const listPlaybooks = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await playbookService.getAll();
    res.status(200).json(data);
  } catch (error) {
    next(error);
  }
}

export const playbookController = {
  createNewPlaybookEntry,
  listPlaybooks
}