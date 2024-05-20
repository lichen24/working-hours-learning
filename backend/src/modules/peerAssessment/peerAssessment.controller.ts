import { z } from "zod";
import { Request, Response } from "express";

import { createPeerAssessment } from "./peerAssessment.validator";
import peerAssessmentService from "./peerAssessment.service";

const createNewPeerAssessment = async (req: Request, res: Response) => {
  try {
    const body = req.body as z.infer<typeof createPeerAssessment>["body"];
    await peerAssessmentService.create(body);
    res.status(201).send("Successfully created peer assessment");
  } catch {
    res.status(500).send("Oops! Something went wrong.");
  }
};

export const peerAssessmentController = {
  createNewPeerAssessment,
};
