import { NextFunction, Request, Response } from "express";
import { z } from "zod";
import projectWorkService from "./projectWork.service";
import { createProjectWork, sentProjectWork } from "./projectWork.validator";

//Creates new projectWork entry
const createNewProjectWork = async (req: Request, res: Response) => {
  try {
    const body = req.body as z.infer<typeof createProjectWork>["body"];
    const existing = await projectWorkService.get({
      //verifies that theres no all ready existing entry by same id
      id: body.id,
    });
    if (existing) {
      console.log(existing);
      res.status(400).json({ Exists: existing });
    } else {
      const newWork = await projectWorkService.create(body);
      res.status(201).json({ created: newWork });
    }
  } catch {
    res.status(409).send("Issue with non existing week or wrong fields");
  }
};

const updateProjectWork = async (req: Request, res: Response) => {
  const body = req.body as z.infer<typeof sentProjectWork>["body"];
  console.log(body)
  const data2 = await projectWorkService.getall(req.params.weekId)
  console.log(data2)
  if (!data2) {
    res.status(400).send("no vihhu")
  }
  const data = await projectWorkService.sent(req.params.weekId, body)
  res.status(200).json(data2)
}
export const projectWorkController = {
  createNewProjectWork,
  updateProjectWork
};
