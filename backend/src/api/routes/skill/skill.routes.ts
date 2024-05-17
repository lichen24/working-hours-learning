import { GET } from "./skill.controller";
import { FastifyInstance } from "fastify";
import authMiddleware from "../../middleware/auth/auth.controller";

// Define the prefix route for the skill API
const PREFIX_ROUTE = "/skill";

// Define the plugin function that registers the skill API routes
async function plugin(app: FastifyInstance, opts: any) {
  // Register the GET route for the skill API
  app.get("/", {
    handler: GET, // Handler function for the GET request
    preHandler: authMiddleware, // Middleware function for authentication
  });
}

// Export the plugin function and the prefix route
export default {
  plugin, // Export the plugin function
  PREFIX_ROUTE, // Export the prefix route
};
