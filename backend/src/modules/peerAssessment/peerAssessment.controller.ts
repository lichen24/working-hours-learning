import { z } from "zod";
import { NextFunction, Request, Response } from "express";
import peerAssessmentService from "./peerAssessment.service";
import { createPeerAssessment } from "./peerAssessment.validator";

const createNewPeerAssessment = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const body = req.body as z.infer<typeof createPeerAssessment>;

  const data = await peerAssessmentService.create(body);
  console.log(data);
  res.status(201).json({ data });
};

export const peerAssessmentController = {
  createNewPeerAssessment,
};
