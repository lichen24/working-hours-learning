import { FastifyReply, FastifyRequest } from "fastify";
import { createProjectWeek } from "./projectWeek.service";
import { findUserById } from "../../utils/user";
import { validator } from "./projectWeek.validator";
import { z } from "zod";
import { Prisma } from "@prisma/client";

export async function POST(req: FastifyRequest, reply: FastifyReply) {
  const body = req.body as z.infer<typeof validator.post.body>;
  const userId = BigInt(req.auth!.userId);
  const user = await findUserById(userId);

  if (!user) {
    reply.code(404)
    return { msg: "User not found" }
  }
  const {
    isIntern,
    week,
    adminsComment,
    courseId,
    projectId
  } = body.payload
  let addprojectweek
  try {
    addprojectweek = await createProjectWeek(
      isIntern,
      week,
      adminsComment,
      userId,
      projectId,
      courseId
    );
  } catch (err) {
    if (!(err instanceof Prisma.PrismaClientInitializationError)) {
      console.log(err);
      reply.code(500)
      return { mgs: "an unknown error" }
    }

  }
}
