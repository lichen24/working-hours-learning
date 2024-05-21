import { $Enums, ProjectScope } from "@prisma/client";
import languages from "../../db/languages.json";
import client from "../../db/prisma";

export type LangCode = keyof typeof languages;

// Create a new project
const createProject = async (
  name: string,
  description: string,
  scope: ProjectScope,
  managerId: string | undefined,
  ownerId: string,
  status: $Enums.ProjectStatus,
  start: Date,
  end: Date,
  languageCodes: LangCode[],
  logoId?: string
) => {
  const projectLanguages = languageCodes.map((langCode) => ({
    code: langCode,
  }));

  // Create the project in the database
  const createdProject = await client.project.create({
    data: {
      name,
      description,
      scope,
      managerId,
      ownerId,
      status,
      start,
      end,
      languages: {
        createMany: {
          data: projectLanguages,
        },
      },
      logoId,
    },
  });

  return createdProject.id;
};

// Delete a project
const deleteProject = async (projectId: string) => {
  await client.project.delete({ where: { id: projectId } });
};

// Get all projects with an optional status filter
const getAllProjects = async (status?: $Enums.ProjectStatus) => {
  return await client.project.findMany({ where: { status } });
};

// Get a project by its ID
const getProjectById = async (id: string) => {
  const project = await client.project.findUnique({ where: { id } });
  if (!project) return null;

  // Find project languages
  const languages = await client.languagesOnProject.findMany({
    where: { projectId: id },
  });

  // Find project members
  const projectMembers = await client.positionsOnUser.findMany({
    where: { projectId: id },
    include: {
      user: {
        select: { firstName: true, lastName: true, email: true },
      },
      role: true,
    },
  });

  // Find open positions
  const openPositions = await client.openPositionsOnProject.findMany({
    where: {
      projectId: id,
    },
  });

  // Find role descriptions
  const roleIds = projectMembers.map((member) => member.roleId);
  roleIds.push(...openPositions.map((position) => position.roleId));

  const roleDescriptions = await client.role.findMany({
    where: {
      id: {
        in: roleIds,
      },
    },
  });

  // Format open positions
  const formattedOpenPositions = openPositions.map((position) => {
    const roleDescription = roleDescriptions.find(
      (role) => role.id === position.roleId
    );
    return {
      role: roleDescription?.name || "No role",
      count: position.count,
    };
  });

  // Create simple data objects for the project owner, manager and members
  const owner = projectMembers.find((user) => user.userId === project.ownerId);
  const manager = projectMembers.find(
    (user) => user.userId === project.managerId
  );
  const ownerInfo = {
    firstName: owner?.user.firstName,
    lastName: owner?.user.lastName,
    email: owner?.user.email,
  };
  const managerInfo = {
    firstName: manager?.user.firstName,
    lastName: manager?.user.lastName,
    email: manager?.user.email,
  };

  const members = projectMembers.map((member) => ({
    userId: member.userId,
    roleId: member.roleId,
    projectId: member.projectId,

    firstName: member.user.firstName,
    lastName: member.user.lastName,
    email: member.user.email,
    role: member.role.name,
  }));

  return {
    ...project,
    members: members,
    languages: languages.map((lang) => lang.code),
    ownerInfo,
    managerInfo,
    openPositions: formattedOpenPositions,
  };
};

export const projectService = {
  createProject,
  deleteProject,
  getAllProjects,
  getProjectById,
};
