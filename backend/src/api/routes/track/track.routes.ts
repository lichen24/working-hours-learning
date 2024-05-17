import { GET } from "./track.controller";
import { FastifyInstance } from "fastify";
import authMiddleware from "../../middleware/auth/auth.controller";

// Define the prefix route for all track routes
const PREFIX_ROUTE = "/track";

// Define the plugin function that registers the track routes
async function plugin(app: FastifyInstance, opts: any) {
  // Register the GET route for track types (study, competence, all)
  app.get("/:trackTypes(^(study|competence|all)$)", {
    handler: GET, // Use the GET handler from track.controller
    preHandler: authMiddleware, // Apply the authMiddleware before handling the request
  });
}

// Export the plugin function and the PREFIX_ROUTE constant
export default {
  plugin, // The plugin function that registers the track routes
  PREFIX_ROUTE, // The prefix route for all track routes
};
