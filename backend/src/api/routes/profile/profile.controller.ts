import { FastifyReply, FastifyRequest } from "fastify";
import { createOrModifyProfile, getFullProfile } from "./profile.service";
import { findUserById } from "../../utils/user";
import { z } from "zod";
import { validator } from "./profile.validator";
import { PrismaClientKnownRequestError } from "@prisma/client/runtime/library";

// Get profile by user ID
export async function GET(req: FastifyRequest, reply: FastifyReply) {
  const userIdParam = (req.params as any).userId;
  const userId = userIdParam ? BigInt(userIdParam) : BigInt(req.auth!.userId);

  try {
    const profile = await getFullProfile(userId);

    if (!profile) {
      reply.code(404);
      return { msg: "Profile not found" };
    }

    return profile;
  } catch (err) {
    reply.code(500);
    return { msg: "An unknown error occurred while getting the profile." };
  }
}

// Create or modify profile
export async function PUT(req: FastifyRequest, reply: FastifyReply) {
  const body = req.body as z.infer<typeof validator.put.body>;
  const userId = BigInt(req.auth!.userId!);
  const user = await findUserById(userId);

  if (!user) {
    reply.code(403);
    return { msg: "You need to be logged in to create a profile." };
  }

  if (user.privilege !== "STUDENT") {
    reply.code(403);
    return {
      msg: 'Only users with privilege "STUDENT" can have their own profile.',
    };
  }

  if (!user.isEmailConfirmed) {
    reply.code(403);
    return { msg: "You need a confirmed email to create a profile." };
  }

  try {
    await createOrModifyProfile(user.id, {
      studyTrackId: BigInt(body.studyTrackId),
      competenceTrackId: BigInt(body.competenceTrackId),
      enrollmentYear: body.enrollmentYear,
      hasGraduated: false,
    });

    reply.code(204);
    return;
  } catch (err) {
    if (!(err instanceof PrismaClientKnownRequestError)) {
      reply.code(500);
      return { msg: "An unknown error occurred." };
    }

    if (err.code === "P2003") {
      const fieldName = err?.meta?.field_name as string | undefined;
      reply.code(400);
      return { msg: `"${fieldName}" has an invalid value.` };
    }
  }

  reply.code(500);
  return { msg: "An unknown error occurred." };
}

// Update profile
export async function PATCH(req: FastifyRequest, reply: FastifyReply) {
  // TODO: Implement logic to update profile
}

// Delete profile
export async function DELETE(req: FastifyRequest, reply: FastifyReply) {
  // TODO: Implement logic to delete profile
}
