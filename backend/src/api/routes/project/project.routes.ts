import {
  ZodTypeProvider,
  serializerCompiler,
  validatorCompiler,
} from "fastify-type-provider-zod";
import { DELETE, GET, POST, GET_BY_ID } from "./project.controller";
import { FastifyInstance } from "fastify";
import { validator } from "./project.validator";
import authMiddleware from "../../middleware/auth/auth.controller";
import fastifyMultipart from "@fastify/multipart";
import multipartPreValidation from "../../middleware/multipart/multipart.controller";

const PREFIX_ROUTE = "/project";

async function plugin(app: FastifyInstance, opts: any) {
  // Register fastify-multipart plugin
  app.register(fastifyMultipart, {
    attachFieldsToBody: true,
    limits: {
      fieldNameSize: 20,
      fieldSize: 10000,
      fields: 10,
      fileSize: 1000000,
      files: 1,
    },
  });

  // Set validator and serializer compilers
  app.setValidatorCompiler(validatorCompiler);
  app.setSerializerCompiler(serializerCompiler);

  // Define routes
  app.route({
    method: "POST",
    url: "/",
    preValidation: multipartPreValidation,
    preHandler: authMiddleware,
    schema: validator.post,
    handler: POST,
  });

  app.route({
    method: "DELETE",
    url: "/",
    preHandler: authMiddleware,
    handler: DELETE,
  });

  app.route({
    method: "GET",
    url: "/",
    preHandler: authMiddleware,
    handler: GET,
  });

  app.route({
    method: "GET",
    url: "/:id",
    preHandler: authMiddleware,
    handler: GET_BY_ID,
  });
}

export default {
  plugin,
  PREFIX_ROUTE,
};
