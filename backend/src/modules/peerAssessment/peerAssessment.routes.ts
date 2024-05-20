import express from "express";
import validator from "../../middleware/validator";

import { createPeerAssessment } from "./peerAssessment.validator";
import { peerAssessmentController } from "./peerAssessment.controller";

export const peerAssessmentRouter = express.Router();

peerAssessmentRouter.post(
  "/peerAssessment",
  validator(createPeerAssessment),
  (req, res) => {
    peerAssessmentController.createNewPeerAssessment(req, res);
  }
);
