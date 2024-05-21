import client from "../../db/prisma";

async function getAllStudyTracks() {
  return await client.studyTrack.findMany();
}

async function getAllCompetenceTracks() {
  return await client.competenceTrack.findMany();
}

export const studyTrackSevice = {
  getAllStudyTracks,
  getAllCompetenceTracks,
};
