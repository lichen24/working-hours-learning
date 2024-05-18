import { GET, PUT } from "./profile.controller";
import { FastifyInstance } from "fastify";
import authMiddleware from "../../middleware/auth/auth.controller";
import {
  ZodTypeProvider,
  serializerCompiler,
  validatorCompiler,
} from "fastify-type-provider-zod";
import { validator } from "./profile.validator";

const PREFIX_ROUTE = "/profile";

// Define the plugin function
async function plugin(app: FastifyInstance, opts: any) {
  // Set the validator and serializer compilers
  app.setValidatorCompiler(validatorCompiler);
  app.setSerializerCompiler(serializerCompiler);

  // Route to get profile by userId
  app.get("/:userId(^[0-9]{19}$)", {
    handler: GET,
    preHandler: authMiddleware,
  });

  // Route to get profile without userId
  app.get("/", {
    handler: GET,
    preHandler: authMiddleware,
  });

  // Route to update profile
  app.withTypeProvider<ZodTypeProvider>().route({
    method: "PUT",
    url: "/",
    handler: PUT,
    preHandler: authMiddleware,
    schema: validator.put,
  });
}

export default {
  plugin, // Export the plugin function
  PREFIX_ROUTE, // Export the prefix route
};
