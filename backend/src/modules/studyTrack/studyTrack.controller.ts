import { Response, Request } from "express";
import { studyTrackSevice } from "./studyTrack.service";

type TrackType = "competence" | "study" | "all";

// Handler for GET request
async function getStudyTracks(
  req: Request<{ trackTypes: TrackType }>,
  res: Response
) {
  const trackTypes: TrackType = req.params.trackTypes;

  const studyTracks = await studyTrackSevice.getAllStudyTracks();
  const competenceTracks = await studyTrackSevice.getAllCompetenceTracks();

  switch (trackTypes) {
    case "competence":
      res.json(competenceTracks);
      return;
    case "study":
      res.json(studyTracks);
      return;
    default:
      res.json({
        studyTracks,
        competenceTracks,
      });
      return;
  }
}

export const studyTrackController = {
  getStudyTracks,
};
