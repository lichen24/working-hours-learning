import { z } from "zod";
import { Request, Response } from "express";

import { createSelfAssessment } from "./selfAssessment.validator";
import { selfAssessmentService } from "./selfAssessment.service";

const getSelfAssessmentById = async (req: Request, res: Response) => {
  try {
    const response = await selfAssessmentService.get(req.params.id);
    if (!response) {
      return res
        .status(404)
        .send("The requested self assessment could not be found.");
    }
    res.status(200).json(response);
  } catch {
    res.status(500).send("Oops! Something went wrong.");
  }
};

const getAllSelfAssessments = async (res: Response) => {
  try {
    const response = await selfAssessmentService.getAll();
    res.status(200).json(response);
  } catch {
    res.status(500).send("Oops! Something went wrong.");
  }
};

const createNewSelfAssessment = async (req: Request, res: Response) => {
  try {
    const body = req.body as z.infer<typeof createSelfAssessment>["body"];

    await selfAssessmentService.create(body);
    res.status(201).send("Successfully created new self assessment.");
  } catch {
    res.status(500).send("Oops! Something went wrong.");
  }
};

const getSelfAssessmentsByUserId = async (req: Request, res: Response) => {
  try {
    const response = await selfAssessmentService.getByUserId(req.params.id);
    res.status(200).json(response);
  } catch {
    res.status(500).send("Oops! Something went wrong.");
  }
};

const getSelfAssessmentsByCourseId = async (req: Request, res: Response) => {
  try {
    const response = await selfAssessmentService.getByCourseId(req.params.id);
    res.status(200).json(response);
  } catch {
    res.status(500).send("Oops! Something went wrong.");
  }
};

const getSelfAssessmentsByProjectId = async (req: Request, res: Response) => {
  try {
    const response = await selfAssessmentService.getByProjectId(req.params.id);
    res.status(200).json(response);
  } catch {
    res.status(500).send("Oops! Something went wrong.");
  }
};

export const selfAssessmentController = {
  getSelfAssessmentById,
  getAllSelfAssessments,
  createNewSelfAssessment,
  getSelfAssessmentsByUserId,
  getSelfAssessmentsByCourseId,
  getSelfAssessmentsByProjectId,
};
