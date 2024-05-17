import { FastifyReply, FastifyRequest } from "fastify";
import { getAllCompetenceTracks, getAllStudyTracks } from "./track.service";

// Handler for GET request
export async function GET(req: FastifyRequest, reply: FastifyReply) {
  // Extract the trackTypes parameter from the request
  const trackTypes: "competence" | "study" | "all" = req.params.trackTypes;

  try {
    // Retrieve all study tracks and convert their IDs to strings
    const studyTracks = (await getAllStudyTracks()).map((track) => ({
      ...track,
      id: track.id.toString(),
    }));

    // Retrieve all competence tracks and convert their IDs to strings
    const competenceTracks = (await getAllCompetenceTracks()).map((track) => ({
      ...track,
      id: track.id.toString(),
    }));

    // Return the appropriate tracks based on the trackTypes parameter
    switch (trackTypes) {
      case "competence":
        return competenceTracks; // Return competence tracks if trackTypes is "competence"
      case "study":
        return studyTracks; // Return study tracks if trackTypes is "study"
      default:
        // If trackTypes is "all" or an invalid value, return both study and competence tracks
        return {
          studyTracks,
          competenceTracks,
        };
    }
  } catch (err) {
    // If an error occurs, set the response code to 500 and return an error message
    reply.code(500);
    return { msg: "An unknown error occurred" };
  }
}

// Handler for POST request
export async function POST(req: FastifyRequest, reply: FastifyReply) {
  // Add your code here for handling POST requests
}

// Handler for PATCH request
export async function PATCH(req: FastifyRequest, reply: FastifyReply) {
  // Add your code here for handling PATCH requests
}

// Handler for DELETE request
export async function DELETE(req: FastifyRequest, reply: FastifyReply) {
  // Add your code here for handling DELETE requests
}
