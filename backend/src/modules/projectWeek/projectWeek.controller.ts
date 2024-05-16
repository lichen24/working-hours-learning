import { NextFunction, Request, Response } from "express";
import projectWeekService from "./projectWeek.service"
import {z} from "zod"
import {createProjectWeek} from "./projectWeek.validator";

const createNewProjectWeek = async ( req: Request, res: Response) => {
  const body = req.body as z.infer<typeof createProjectWeek>;
  
  await projectWeekService.create(body);
  res.status(201);

}

export const projectWeekController = {
  createNewProjectWeek
}

/*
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
*/