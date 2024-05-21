import express from "express";
import { studyTrackSevice } from "./studyTrack.service";

export const studyTrackRouter = express.Router();

studyTrackRouter.get(
  "/:trackTypes(^(study|competence|all)$)",
  studyTrackSevice.getAllStudyTracks
);
