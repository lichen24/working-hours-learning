import { NextFunction, Request, Response } from "express";
import { z } from "zod";
import projectWorkService from "./projectWork.service";
import {
  createProjectWork,
  updateProjectWork,
  verifyProjectWork,
} from "./projectWork.validator";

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
    res
      .status(409)
      .send("(╬▔皿▔)╯ Issue with non existing week or wrong fields ");
  }
};

//SentsProjectWork
const sentExistingProjectWork = async (req: Request, res: Response) => {
  const body = req.body as z.infer<typeof updateProjectWork>["body"];
  const data = await projectWorkService.update(req.params.id, body);
  console.log(data);
  res.status(200).json(data);
};

//verifySingularProjectWork
const verifySentProjectWork = async (req: Request, res: Response) => {
  const body = req.body as z.infer<typeof verifyProjectWork>["body"];
  const data = await projectWorkService.verify(req.params.id, body);
  console.log(data);
  res.status(200).json(data);
};
export const projectWorkController = {
  createNewProjectWork,
  sentExistingProjectWork,
  verifySentProjectWork,
};
