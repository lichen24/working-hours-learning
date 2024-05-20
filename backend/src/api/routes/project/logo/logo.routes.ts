import { FastifyInstance } from "fastify";
import { ZodTypeProvider } from "fastify-type-provider-zod";
import { GET } from "./logo.controller"; // Import the GET function from the logo.controller file
import authMiddleware from "../../../middleware/auth/auth.controller"; // Import the authMiddleware function from the auth.controller file

// Define the prefix route for logo-related endpoints
const PREFIX_ROUTE = "/project/logo";

// Define the plugin function that registers the logo route
async function plugin(app: FastifyInstance, opts: any) {
  // Register the GET route for retrieving a logo by ID
  app.withTypeProvider<ZodTypeProvider>().route({
    method: "GET",
    url: "/:logoId(^[0-9]{19}$)", // Define the URL pattern for the route, which expects a logoId parameter with 19 digits
    preHandler: authMiddleware, // Apply the authMiddleware function as a pre-handler for the route
    handler: GET, // Set the GET function as the handler for the route
  });
}

// Export the plugin function and the prefix route
export default {
  plugin, // Export the plugin function
  PREFIX_ROUTE, // Export the prefix route
};
