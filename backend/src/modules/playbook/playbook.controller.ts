import { NextFunction, Request, Response } from "express";
import { z } from "zod";
import playbookService from "./playbook.service";
import { createPlaybook } from "./playbook.validator";

//Function to create new playbook entry
const createNewPlaybookEntry = async (req: Request, res: Response) => {
  try {
    const body = req.body as z.infer<typeof createPlaybook>;
    const validatedBody = createPlaybook.parse(body);

    //Checking if the playbook is accepted
    if (body.accepted) {
      //Creating the playbook according to the data given
      await playbookService.create(validatedBody);
      res.status(201).json({ message: "Playbook entry created successfully" });
    } else {
      //In case hasn't been accepted return this
      return res
        .status(400)
        .json({ error: "The playbook hasn't been accepted!" });
    }
  } catch (error) {
    console.error("Error creating playbook entry:", error);
    return res.status(500).json({ error: "Internal Server Error" });
  }
};

//Function to list all playbooks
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

//Function to list a playbook by it's ID
const listOnePlaybookById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const playBookEntry = await playbookService.getById(id);

    //If playbook doesn't have an ID return not found
    if (!playBookEntry) {
      return res.status(404).json({ error: "Playbook entry not found" });
    }

    return res.status(200).json(playBookEntry);
  } catch (error) {
    //Incase comes some other error respond with this
    console.error("Error getting playbook entry:", error);
    return res.status(500).json({ error: "Internal Server error" });
  }
};

export const playbookController = {
  createNewPlaybookEntry,
  listPlaybooks,
  listOnePlaybookById,
};
