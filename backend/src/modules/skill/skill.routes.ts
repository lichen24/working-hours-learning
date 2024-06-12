import express from "express"
import { skillService } from "./skill.service"

export const skillRouter = express.Router()

// Get all skills
skillRouter.get("/", skillService.getAllSkills)
