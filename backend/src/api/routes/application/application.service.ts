import { $Enums } from "@prisma/client";
import assert from "assert";
import client from "../../../db/client";
import { genSnowflake } from "../../../id";

// Function to create a new application
export async function createApplication(
  projectId: bigint,
  applicantId: bigint,
  roleId: bigint,
  skillId: bigint,
  courseId: bigint,
  priority: number,
  body: string,
  appliedAt?: Date,
  status?: $Enums.ApplicationStatus
) {
  assert(priority <= 2 && priority >= 0, "Invalid priority");

  const snowflake = genSnowflake();

  // Create a new application in the database
  await client.applicationsOnProject.create({
    data: {
      id: snowflake,
      projectId,
      applicantId,
      skillId,
      roleId,
      courseId,
      priority,
      body,
      appliedAt,
      status,
    },
  });
}

interface IApplicationFilter {
  projectId?: bigint;
  roleId?: bigint;
  applicantId?: bigint;
  courseId?: bigint;
  enrollmentYear?: number;
}

// Function to find applications based on a filter
export async function findApplicationByFilter(filter: IApplicationFilter) {
  const result = await client.applicationsOnProject.findMany({
    orderBy: {
      priority: "asc",
    },
    where: {
      ...filter,
      applicant: {
        profile: {
          enrollmentYear: filter.enrollmentYear,
        },
      },
    },
    include: {
      role: true,
      project: true,
      applicant: true,
      course: true,
      skill: true,
    },
  });

  // Map the result to a simplified format
  return result.map((application) => ({
    id: application.id.toString(),
    status: application.status,
    priority: application.priority,
    appliedAt: application.appliedAt.toISOString(),
    project: {
      id: application.project.id.toString(),
      name: application.project.name,
      description: application.project.description,
      scope: application.project.scope,
    },
    role: {
      ...application.role,
      id: application.roleId.toString(),
    },
    skill: {
      ...application.skill,
      id: application.skillId.toString(),
    },
    applicant: {
      id: application.applicantId.toString(),
      firstName: application.applicant.firstName,
      lastName: application.applicant.lastName,
      email: application.applicant.email,
      bio: application.applicant.bio,
    },
    course: {
      ...application.course,
      id: application.id.toString(),
    },
  }));
}

// Function to check if a user is enrolled in an active course
export async function isUserInActiveCourse(
  userId: bigint,
  courseId: bigint
): Promise<boolean> {
  const result = await client.coursesOnStudent.findFirst({
    where: { courseId, studentId: userId, course: { isActive: true } },
  });

  return !!result;
}

// Function to get the count of open positions in a project for a specific role
export async function getProjectPositionsOpenCount(
  projectId: bigint,
  roleId: bigint
): Promise<number> {
  const totalOpenPositions =
    (
      await client.openPositionsOnProject.findFirst({
        where: { projectId, roleId },
        select: {
          count: true,
        },
      })
    )?.count ?? 0;

  const positionUsed = await client.positionsOnUser.count({
    where: { projectId, roleId },
  });

  let result = totalOpenPositions - positionUsed;
  if (result < 0) result = 0;

  return result;
}
