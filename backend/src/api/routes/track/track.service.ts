import client from "../../../db/client";

/**
 * Retrieves all study tracks from the database.
 * @returns {Promise<Array>} All study tracks that exist.
 */
export async function getAllStudyTracks() {
  // Retrieve all study tracks from the database
  const studyTracks = await client.studyTrack.findMany();

  return studyTracks;
}

/**
 * Retrieves all competence tracks from the database.
 * @returns {Promise<Array>} All competence tracks that exist.
 */
export async function getAllCompetenceTracks() {
  // Retrieve all competence tracks from the database
  const competenceTracks = await client.competenceTrack.findMany();

  return competenceTracks;
}
