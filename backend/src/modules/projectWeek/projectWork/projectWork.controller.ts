import { NextFunction, Request, Response } from "express";
import {z} from "zod";
import projectWorkService from "./projectWork.service";
import { createProjectWork } from "./projectWork.validator";

const createNewProjectWork = async ( req: Request, res: Response) => {
    const body = req.body as z.infer<typeof createProjectWork>

    await projectWorkService.create(body);
    res.status(201);
}

export const projectWorkController = {
    createNewProjectWork
}