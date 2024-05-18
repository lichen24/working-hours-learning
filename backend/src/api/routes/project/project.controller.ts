import { FastifyReply, FastifyRequest } from "fastify";
import { findUserById } from "../../utils/user";
import { $Enums, Prisma } from "@prisma/client";
import { validator } from "./project.validator";
import { z } from "zod";
import {
  getAllProjects,
  getProjectById,
  createProject,
  writeImageBuffer,
  deleteProject,
  LangCode,
} from "./project.service";
import { parseISO } from "date-fns";
import { fileTypeFromBuffer } from "../../utils/fileType";
import sharp from "sharp";
import { genSnowflake } from "../../../id";

// Get all projects
export async function GET(req: FastifyRequest, reply: FastifyReply) {
  const projects = await getAllProjects();

  // Map bigint fields to string
  return projects.map((project) => ({
    ...project,
    id: project.id.toString(),
    managerId: project.managerId?.toString(),
    ownerId: project.ownerId.toString(),
    logoId: project.logoId?.toString(),
  }));
}

// Get project by ID
export async function GET_BY_ID(req: FastifyRequest, reply: FastifyReply) {
  const projectIdParam = (req.params as any).id;

  if (!projectIdParam) {
    reply.code(400);
    return { msg: "Project id is required" };
  }

  const id = BigInt(projectIdParam);
  const project = await getProjectById(id);

  if (!project) {
    reply.code(404);
    return { msg: "Project not found" };
  }

  // Map bigint fields to string
  return {
    ...project,
    id: project.id.toString(),
    managerId: project.managerId?.toString(),
    ownerId: project.ownerId.toString(),
    logoId: project.logoId?.toString(),
    members: project.members.map((member) => ({
      ...member,
      userId: member.userId.toString(),
      projectId: member.projectId.toString(),
      roleId: member.roleId.toString(),
    })),
  };
}

// Create a new project
export async function POST(req: FastifyRequest, reply: FastifyReply) {
  const body = req.body as z.infer<typeof validator.post.body>;
  const userId = req.auth!.userId;
  const user = await findUserById(userId);

  // Check user privileges
  if (user?.privilege != $Enums.Privilege.ADMIN) {
    reply.code(403);
    return { msg: "You do not have the permission to create projects." };
  }

  const {
    name,
    description,
    scope,
    managerId,
    ownerId,
    status,
    start,
    end,
    languages,
  } = body.payload;

  const startDate = parseISO(start);
  const endDate = parseISO(end);

  if (isNaN(startDate as any) || isNaN(endDate as any)) {
    reply.code(400);
    return { msg: "Invalid date format" };
  }

  const logoBuffer: Buffer | undefined = body.logo;
  let logoId: bigint | undefined;
  let modifiedLogoBuffer;

  if (logoBuffer) {
    // Generate an id for the logo
    logoId = genSnowflake();

    const fileType = fileTypeFromBuffer(logoBuffer);

    if (fileType != "png" && fileType != "jpg") {
      reply.code(415);
      return { msg: "Unsupported logo file type." };
    }

    modifiedLogoBuffer = await sharp(logoBuffer)
      .resize(256, 256)
      .webp()
      .toBuffer();
  }

  let projectId: bigint | undefined = undefined;

  try {
    projectId = await createProject(
      name,
      description,
      scope,
      managerId ? BigInt(managerId) : undefined,
      BigInt(ownerId),
      status,
      startDate,
      endDate,
      languages as LangCode[],
      logoId
    );
  } catch (err) {
    if (!(err instanceof Prisma.PrismaClientKnownRequestError)) {
      console.log(err);
      reply.code(500);
      return { msg: "An unknown error occurred." };
    }

    switch (err.code) {
      case "P2002":
        reply.code(400);
        return { msg: `Project with name "${name}" already exists.` };
      case "P2003":
        reply.code(400);
        return { msg: `"${err.meta?.field_name}" is an invalid user id.` };
      default:
        break;
    }
  }

  if (modifiedLogoBuffer && logoId) {
    // Write the project logo to the disk
    try {
      await writeImageBuffer(modifiedLogoBuffer, logoId);
    } catch (err) {
      // Attempt to delete the project from the db if profile writing fails
      await deleteProject(projectId!);

      reply.code(500);
      return { msg: "An unknown error occurred when uploading project logo." };
    }
  }

  reply.code(204);
}

export async function PATCH(req: FastifyRequest, reply: FastifyReply) {
  // TODO: Implement PATCH functionality
}

export async function DELETE(req: FastifyRequest, reply: FastifyReply) {
  // TODO: Implement DELETE functionality
}
