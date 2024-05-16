import { $Enums } from "@prisma/client";
import path from "path";
import client from "../../../db/client";
import fs from "fs/promises";
import { genSnowflake } from "../../../id";
import { PROJECT_LOGO_DIRECTORY } from "../../../db/upload";
import languages from "../../../../assets/languages.json";

export type LangCode = keyof typeof languages;

// Create a new project
export async function createProject(
  name: string,
  description: string,
  scope: $Enums.ProjectScope,
  managerId: bigint | undefined,
  ownerId: bigint,
  status: $Enums.ProjectStatus,
  start: Date,
  end: Date,
  languageCodes: LangCode[],
  logoId?: bigint
): Promise<bigint> {
  const snowflake = genSnowflake();

  // Create language objects
  const projectLanguages = languageCodes.map((langCode) => ({
    id: genSnowflake(),
    code: langCode,
  }));

  // Create the project in the database
  await client.project.create({
    data: {
      id: snowflake,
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

  return snowflake;
}

// Delete a project
export async function deleteProject(projectId: bigint) {
  await client.project.delete({ where: { id: projectId } });
}

// Get all projects with an optional status filter
export async function getAllProjects(status?: $Enums.ProjectStatus) {
  return await client.project.findMany({ where: { status } });
}

// Get a project by its ID
export async function getProjectById(id: bigint) {
  const project = await client.project.findUnique({ where: { id } });
  if (!project) return null;

  // Find project languages
  const languages = await client.languagesOnProject.findMany({
    where: { projectId: id },
  });

  // Find project members
  const projectMembers = await client.positionsOnUser.findMany({
    where: { projectId: id },
  });

  // Gather the ids of all project members, owner, and manager into an array
  const projectMemberIds = projectMembers.map((member) => member.userId);
  projectMemberIds.push(project.ownerId);
  if (project.managerId) {
    projectMemberIds.push(project.managerId);
  }

  // Fetch user details for project members, owner, and manager
  const users = await client.user.findMany({
    where: {
      id: {
        in: projectMemberIds,
      },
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
      color: roleDescription?.color || "-",
      count: position.count,
    };
  });

  // Add user details and role descriptions to project members
  projectMembers.forEach((member) => {
    const user = users.find((user) => user.id === member.userId);
    member.firstName = user?.firstName;
    member.lastName = user?.lastName;
    member.email = user?.email;

    const roleDescription = roleDescriptions.find(
      (role) => role.id === member.roleId
    );
    member.roleDescription = {
      name: roleDescription?.name || "No role",
      color: roleDescription?.color || "-",
    };
  });

  // Get owner and manager details
  const owner = users.find((user) => user.id === project.ownerId);
  const manager = users.find((user) => user.id === project.managerId);
  const ownerInfo = {
    firstName: owner?.firstName,
    lastName: owner?.lastName,
    email: owner?.email,
  };
  const managerInfo = {
    firstName: manager?.firstName,
    lastName: manager?.lastName,
    email: manager?.email,
  };

  return {
    ...project,
    members: projectMembers,
    languages: languages.map((lang) => lang.code),
    ownerInfo,
    managerInfo,
    openPositions: formattedOpenPositions,
  };
}

// Write an image buffer to a file
export async function writeImageBuffer(
  buffer: Buffer,
  id: bigint
): Promise<void> {
  const filename = `${id.toString()}.webp`;
  const filepath = path.join(PROJECT_LOGO_DIRECTORY, filename);

  await fs.writeFile(filepath, buffer);
}
