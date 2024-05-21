import { Request, Response } from "express";
import { LangCode, projectService } from "./project.service";
import { z } from "zod";
import { projectValidator } from "./project.validator";
import userService from "../users/user.service";
import { Privilege } from "@prisma/client";
import { StatusCodes } from "http-status-codes";
import { RequestError } from "../../utils/errors";
import { v4 as uuid } from "uuid";
import { fileTypeFromBuffer } from "../../utils/fileType";
import sharp from "sharp";
import { writeImageBuffer } from "../../utils/image";

// Get all projects
const getAllProjects = async (req: Request, res: Response) => {
  const projects = await projectService.getAllProjects();

  // Map bigint fields to string
  return projects.map((project) => ({
    ...project,
    id: project.id,
    managerId: project.managerId,
    ownerId: project.ownerId,
    logoId: project.logoId,
  }));
};

// Get project by ID
const getProjectById = async (req: Request<{ id: string }>, res: Response) => {
  const projectIdParam = req.params.id;

  if (!projectIdParam) {
    throw new RequestError(StatusCodes.BAD_REQUEST, "Project id is required");
  }

  const project = await projectService.getProjectById(projectIdParam);

  if (!project) {
    throw new RequestError(StatusCodes.NOT_FOUND, "Project not found");
  }

  return {
    ...project,
    id: project.id,
    managerId: project.managerId,
    ownerId: project.ownerId,
    logoId: project.logoId,
    members: project.members,
  };
};

// Create a new project
const createProject = async (req: Request, res: Response) => {
  const body = req.body as z.infer<
    typeof projectValidator.updateProjectValidator
  >["body"];
  const user = await userService.get({ id: req.user!.userId });

  if (!user) {
    throw new RequestError(StatusCodes.BAD_REQUEST, "User not found.");
  }

  // Check user privileges
  if (user.privilege != Privilege.ADMIN) {
    throw new RequestError(
      StatusCodes.FORBIDDEN,
      "You do not have the permission to create projects."
    );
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

  const startDate = new Date(start);
  const endDate = new Date(end);

  if (isNaN(startDate.getTime()) || isNaN(endDate.getTime())) {
    throw new RequestError(StatusCodes.BAD_REQUEST, "Invalid date format");
  }

  const logoBuffer: Buffer | undefined = body.logo;
  const logoId = uuid();
  let modifiedLogoBuffer;

  if (logoBuffer) {
    const fileType = fileTypeFromBuffer(logoBuffer);

    if (fileType != "png" && fileType != "jpg") {
      throw new RequestError(
        StatusCodes.UNSUPPORTED_MEDIA_TYPE,
        "Unsupported logo file type."
      );
    }

    modifiedLogoBuffer = await sharp(logoBuffer)
      .resize(256, 256)
      .webp()
      .toBuffer();
  }

  const projectId = await projectService.createProject(
    name,
    description,
    scope,
    managerId ?? undefined,
    ownerId,
    status,
    startDate,
    endDate,
    languages as LangCode[],
    logoId
  );

  if (modifiedLogoBuffer && logoId) {
    try {
      await writeImageBuffer(modifiedLogoBuffer, logoId);
    } catch (err) {
      await projectService.deleteProject(projectId!);

      throw new RequestError(
        StatusCodes.INTERNAL_SERVER_ERROR,
        "An unknown error occurred when uploading project logo."
      );
    }
  }

  res.sendStatus(StatusCodes.NO_CONTENT);
};

export const projectController = {
  getAllProjects,
  getProjectById,
  createProject,
};
