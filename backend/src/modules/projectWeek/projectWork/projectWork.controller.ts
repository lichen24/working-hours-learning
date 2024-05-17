import { NextFunction, Request, Response } from "express";
import {z} from "zod";
import projectWorkService from "./projectWork.service";
import { createProjectWork } from "./projectWork.validator";
import projectWeekService from "../projectWeek.service";

const createNewProjectWork = async ( req: Request, res: Response) => {
    const body = req.body as z.infer<typeof createProjectWork>
    const user = await projectWeekService.get
//No dublicate handling so crashes if that happens also should crash if theres no user, project or course with id existing need to add logic to check and cancel if none found
    await projectWorkService.create(body);
    res.status(201);
}

export const projectWorkController = {
    createNewProjectWork
}