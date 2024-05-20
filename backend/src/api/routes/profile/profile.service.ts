import { $Enums, StudentProfile } from "@prisma/client";
import client from "../../../db/client";

// Interface for the full user profile
export interface FullUserProfile {
  id: string;
  firstName: string;
  lastName: string;
  bio: string;
  email: string;
  privilege: $Enums.Privilege;
  lastLogin: string;
  hasGraduated: boolean;
  enrollmentYear: number;
  skills: Skill[];
  roles: Role[];
  studyTrack: string;
  competenceTrack: string;
}

// Interface for the skill
interface Skill {
  name: string;
  color: string;
  isDesired: boolean;
}

// Interface for the role
interface Role {
  name: string;
  color: string;
  isInterested: boolean;
}

// Retrieve the full user profile
export async function getFullProfile(
  userId: bigint
): Promise<FullUserProfile | null> {
  const result = await client.user.findUnique({
    where: { id: userId },
    select: {
      firstName: true,
      lastName: true,
      bio: true,
      email: true,
      privilege: true,
      lastLogin: true,
      roles: {
        select: {
          role: {
            select: {
              name: true,
              color: true,
            },
          },
          isInterested: true,
        },
      },
      skills: {
        select: {
          skill: {
            select: {
              name: true,
              color: true,
            },
          },
          isDesired: true,
        },
      },
      profile: {
        select: {
          hasGraduated: true,
          enrollmentYear: true,
          studyTrack: {
            select: {
              name: true,
            },
          },
          competenceTrack: {
            select: {
              name: true,
            },
          },
        },
      },
    },
  });

  if (!result) {
    return null;
  }

  // Map the skills and roles to a simplified structure
  const skills: Skill[] = result.skills.map((skill) => ({
    name: skill.skill.name,
    color: skill.skill.color,
    isDesired: skill.isDesired,
  }));

  const roles: Role[] = result.roles.map((role) => ({
    name: role.role.name,
    color: role.role.color,
    isInterested: role.isInterested,
  }));

  // Create the full profile object
  const profile: FullUserProfile = {
    id: userId.toString(),
    firstName: result.firstName,
    lastName: result.lastName,
    bio: result.bio,
    email: result.email,
    privilege: result.privilege,
    lastLogin: result.lastLogin.toISOString(),
    skills,
    roles,
    studyTrack: result.profile?.studyTrack?.name,
    competenceTrack: result.profile?.competenceTrack?.name,
    ...result.profile,
  };

  return profile;
}

// Create or modify the user profile
export async function createOrModifyProfile(
  userId: bigint,
  profile: Omit<StudentProfile, "id">
) {
  await client.studentProfile.upsert({
    where: { id: userId },
    update: profile,
    create: { id: userId, ...profile },
  });
}
