import { FastifyInstance } from "fastify";
import { ZodTypeProvider } from "fastify-type-provider-zod";
import { GET } from "./logo.controller";
import authMiddleware from "../../../middleware/auth/auth.controller";

// Define the prefix route for logo-related endpoints
const PREFIX_ROUTE = "/project/logo";

// Define the plugin function that registers the logo route
async function plugin(app: FastifyInstance, opts: any) {
  // Register the GET route for retrieving a logo by ID
  app.withTypeProvider<ZodTypeProvider>().route({
    method: "GET",
    url: "/:logoId(^[0-9]{19}$)",
    preHandler: authMiddleware,
    handler: GET,
  });
}

// Export the plugin function and the prefix route
export default {
  plugin,
  PREFIX_ROUTE,
};
