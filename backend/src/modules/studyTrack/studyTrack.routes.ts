import express from "express";
import { studyTrackSevice } from "./studyTrack.service";

export const studyTrackRoutes = express.Router();

studyTrackRoutes.get(
  "/:trackTypes(^(study|competence|all)$)",
  studyTrackSevice.getAllStudyTracks
);
