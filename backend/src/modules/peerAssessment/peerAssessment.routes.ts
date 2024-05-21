import express from "express";
import validator from "../../middleware/validator";

import { createPeerAssessment } from "./peerAssessment.validator";
import { peerAssessmentController } from "./peerAssessment.controller";

export const peerAssessmentRouter = express.Router();

peerAssessmentRouter.get("/peerAssessment/:id", (req, res) => {
  peerAssessmentController.getPeerAssessmentById(req, res);
});

peerAssessmentRouter.get("/peerAssessments", (_, res) => {
  peerAssessmentController.getAllPeerAssessments(res);
});

peerAssessmentRouter.post(
  "/createPeerAssessment",
  validator(createPeerAssessment),
  (req, res) => {
    peerAssessmentController.createNewPeerAssessment(req, res);
  }
);
