import { ApplicationStatus } from "@prisma/client";
import assert from "assert";
import client from "../../db/prisma";

// Function to create a new application
async function createApplication(
  projectId: string,
  applicantId: string,
  roleId: string,
  skillId: string,
  courseId: string,
  priority: number,
  body: string,
  appliedAt?: Date,
  status?: ApplicationStatus
) {
  // Create a new application in the database
  await client.applicationsOnProject.create({
    data: {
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
  projectId?: string;
  roleId?: string;
  applicantId?: string;
  courseId?: string;
  enrollmentYear?: number;
}

// Function to find applications based on a filter
async function findApplicationByFilter(filter: IApplicationFilter) {
  const result = await client.applicationsOnProject.findMany({
    orderBy: {
      priority: "asc",
    },
    where: {
      ...filter,
      applicant: {
        studentProfile: {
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
async function isUserInActiveCourse(
  userId: string,
  courseId: string
): Promise<boolean> {
  const result = await client.coursesOnStudent.findFirst({
    where: { courseId, studentId: userId, course: { isActive: true } },
  });

  return !!result;
}

// Function to get the count of open positions in a project for a specific role
async function getProjectPositionsOpenCount(
  projectId: string,
  roleId: string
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

export const applicationService = {
  createApplication,
  findApplicationByFilter,
  isUserInActiveCourse,
  getProjectPositionsOpenCount,
};
