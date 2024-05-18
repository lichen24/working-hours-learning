import { FastifyInstance } from "fastify";
import authMiddleware from "../../middleware/auth/auth.controller";
import {
  ZodTypeProvider,
  serializerCompiler,
  validatorCompiler,
} from "fastify-type-provider-zod";
import { validator } from "./application.validator";
import { GET, POST } from "./application.controller";

// Define the base route prefix for the application routes
const PREFIX_ROUTE = "/application";

// Define the plugin function that will be registered with Fastify
async function plugin(app: FastifyInstance, opts: any) {
  // Set the validator and serializer compilers for the app
  app.setValidatorCompiler(validatorCompiler);
  app.setSerializerCompiler(serializerCompiler);

  // Create a type provider for Zod type validation
  const typeProvider = app.withTypeProvider<ZodTypeProvider>();

  // Define a route for creating a new application
  typeProvider.route({
    url: "/",
    method: "POST",
    handler: POST,
    schema: validator.post,
    preHandler: authMiddleware,
  });

  // Define a route for retrieving applications
  typeProvider.route({
    url: "/",
    method: "GET",
    handler: GET,
    schema: validator.get,
    preHandler: authMiddleware,
  });
}

// Export the plugin function and the base route prefix
export default {
  plugin,
  PREFIX_ROUTE,
};
