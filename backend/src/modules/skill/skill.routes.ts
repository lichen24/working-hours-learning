import express from "express";
import { skillService } from "./skill.service";

export const skillRouter = express.Router();

skillRouter.get(
  "/:trackTypes(^(study|competence|all)$)",
  skillService.getAllSkills
);

