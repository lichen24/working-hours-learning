import { z } from "zod";
import { Request, Response } from "express";

import { createPeerAssessment } from "./peerAssessment.validator";
import { peerAssessmentService } from "./peerAssessment.service";

const getPeerAssessmentById = async (req: Request, res: Response) => {
  try {
    const response = await peerAssessmentService.get(req.params.id);

    if (!response) {
      return res
        .status(404)
        .send("The requested peer assessment could not be found.");
    }

    res.json(response);
  } catch {
    res.status(500).send("Oops! Something went wrong.");
  }
};

const getAllPeerAssessments = async (res: Response) => {
  try {
    const response = await peerAssessmentService.getAll();
    res.json(response);
  } catch {
    res.status(500).send("Oops! Something went wrong.");
  }
};

const createNewPeerAssessment = async (req: Request, res: Response) => {
  try {
    const body = req.body as z.infer<typeof createPeerAssessment>["body"];

    await peerAssessmentService.create(body);
    res.status(201).send("Successfully created new peer assessment.");
  } catch {
    res.status(500).send("Oops! Something went wrong.");
  }
};

const getPeerAssessmentsByAssesserId = async (req: Request, res: Response) => {
  try {
    const response = await peerAssessmentService.getByAssesserId(req.params.id);
    res.json(response);
  } catch {
    res.status(500).send("Oops! Something went wrong.");
  }
};

const getPeerAssessmentsByAssessedId = async (req: Request, res: Response) => {
  try {
    const response = await peerAssessmentService.getByAssessedId(req.params.id);
    res.json(response);
  } catch {
    res.status(500).send("Oops! Something went wrong.");
  }
};

export const peerAssessmentController = {
  getPeerAssessmentById,
  getAllPeerAssessments,
  createNewPeerAssessment,
  getPeerAssessmentsByAssesserId,
  getPeerAssessmentsByAssessedId,
};
