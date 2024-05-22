import { Response, Request } from "express";
import { skillService } from "./skill.service";

const getAllSkills = async (req: Request, res: Response) => {
  const skills = await skillService.getAllSkills();
  res.json(skills);
};

export const skillController = {
  getAllSkills,
};
