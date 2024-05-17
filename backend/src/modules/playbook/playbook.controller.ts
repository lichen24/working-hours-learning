import { NextFunction, Request, Response } from "express";
import { z } from "zod";
import playbookService from "./playbook.service";
import { createPlaybook } from "./playbook.validator";

const createNewPlaybookEntry = async (req: Request, res: Response) => {
  try {
    const body = req.body as z.infer<typeof createPlaybook>;
    const validatedBody = createPlaybook.parse(body);

    if (body.accepted) {
      await playbookService.create(validatedBody);
      res.status(201).json({ message: "Playbook entry created successfully" });
    } else {
      return res
        .status(400)
        .json({ error: "The play book hasn't been accepted!" });
    }
  } catch (error) {
    console.error("Error creating playbook entry:", error);
    return res.status(500).json({ error: "Internal Server Error" });
  }
};

const listPlaybooks = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const data = await playbookService.getAll();
    res.status(200).json(data);
  } catch (error) {
    next(error);
  }
};

const listOnePlaybookById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const playBookEntry = await playbookService.getById(id);

    if (!playBookEntry) {
      return res.status(404).json({ error: "Playbook entry not found" });
    }

    return res.status(200).json(playBookEntry);
  } catch (error) {
    console.error("Error getting playbook entry:", error);
    return res.status(500).json({ error: "Internal Server error" });
  }
};

export const playbookController = {
  createNewPlaybookEntry,
  listPlaybooks,
  listOnePlaybookById,
};
