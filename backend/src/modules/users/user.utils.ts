import { Prisma } from "@prisma/client"
import * as fs from "fs/promises"
import path from "path"
import env from "../../utils/env"

type PrismaUserPayload = Prisma.UserGetPayload<{
  select: typeof userSelectInput
}>

type PrismaUserSimplePayload = Prisma.UserGetPayload<{
  select: typeof userSimpleSelectInput
}>

type PrismaUserAdminPayload = Prisma.UserGetPayload<{
  select: typeof userAdminSelectInput
}>

const userSelectInput = Prisma.validator<Prisma.UserSelect>()({
  // Basic info
  id: true,
  firstName: true,
  lastName: true,
  email: true,

  // Socials
  discordUsername: true,
  linkedInLink: true,

  // Misc
  isAvailable: true,
  bio: true,
  privilege: true,
  lastLogin: true,

  // Roles
  roles: {
    select: {
      role: {
        select: {
          id: true,
          name: true,
        },
      },
      isInterested: true,
    },
  },

  // Skills
  skills: {
    select: {
      skill: {
        select: {
          id: true,
          name: true,
        },
      },
      wantToLearn: true,
    },
  },

  // Student profile
  studentProfile: {
    select: {
      hasGraduated: true,
      enrollmentYear: true,
      studyTrack: {
        select: {
          fullName: true,
        },
      },
      competenceTrack: {
        select: {
          fullName: true,
        },
      },
    },
  },
})

const userSimpleSelectInput = Prisma.validator<Prisma.UserSelect>()({
  id: true,
  firstName: true,
  lastName: true,
  email: true,
  privilege: true,
  lastLogin: true,
  studentProfile: {
    select: {
      hasGraduated: true,
      enrollmentYear: true,
      studyTrack: {
        select: {
          fullName: true,
        },
      },
      competenceTrack: {
        select: {
          fullName: true,
        },
      },
    },
  },
})

const userAdminSelectInput = Prisma.validator<Prisma.UserSelect>()({
  id: true,
  firstName: true,
  lastName: true,
  email: true,
  isAvailable: true,
  coursesOnStudent: {
    select: {
      course: {
        select: {
          name: true,
        },
      },
    },
  },
  studentProfile: {
    select: {
      studyTrack: {
        select: {
          fullName: true,
        },
      },
      hasGraduated: true,
    },
  },
})

const userResponseMap = (user: PrismaUserPayload, isIntern: boolean) => {
  return {
    // Basic information
    id: user.id,
    firstName: user.firstName,
    lastName: user.lastName,
    email: user.email,

    // Socials
    discord: user.discordUsername,
    linkedIn: user.linkedInLink,

    // Profile
    isIntern,
    bio: user.bio,
    profileImage: `${env.BACKEND_HOST}/api/v1/user/image/${user.id}`,
    isAvailable: user.isAvailable,

    // Misc
    privilege: user.privilege,
    lastLogin: user.lastLogin,

    // Roles
    roles: user.roles.map((role) => ({
      id: role.role.id,
      name: role.role.name,
      isInterested: role.isInterested,
    })),

    // Skills
    skills: user.skills.map((skill) => ({
      id: skill.skill.id,
      name: skill.skill.name,
      wantToLearn: skill.wantToLearn,
    })),

    // Student profile | user.studentProfile && {} is used to prevent null errors
    studentProfile: user.studentProfile && {
      hasGraduated: user.studentProfile.hasGraduated,
      enrollmentYear: user.studentProfile.enrollmentYear,
      studyTrack: user.studentProfile.studyTrack?.fullName,
      competenceTrack: user.studentProfile.competenceTrack?.fullName,
    },
  }
}

const userSimpleResponseMap = (
  user: PrismaUserSimplePayload,
  isIntern: boolean
) => {
  return {
    // Basic information
    id: user.id,
    firstName: user.firstName,
    lastName: user.lastName,
    email: user.email,

    // Profile
    profileImage: `${env.BACKEND_HOST}/api/v1/user/image/${user.id}`,

    // Misc
    isIntern,
    privilege: user.privilege,
    lastLogin: user.lastLogin,

    // Student profile | user.studentProfile && {} is used to prevent null errors
    studentProfile: user.studentProfile && {
      hasGraduated: user.studentProfile.hasGraduated,
      enrollmentYear: user.studentProfile.enrollmentYear,
      studyTrack: user.studentProfile.studyTrack?.fullName,
      competenceTrack: user.studentProfile.competenceTrack?.fullName,
    },
  }
}
const UserAdminResponseMap = (user: PrismaUserAdminPayload) => {
  return {
    id: user.id,
    firstName: user.firstName,
    lastName: user.lastName,
    email: user.email,
    isAvailable: user.isAvailable,
    studyTrack: user.studentProfile?.studyTrack,
    course: user.coursesOnStudent,
    graduation: user.studentProfile?.hasGraduated,
  }
}

const isCommonPassword = async (password: string) => {
  const filename = path.join(process.cwd(), "assets", "common_passwords.txt")
  const contents = await fs.readFile(filename, "utf-8")
  return contents.includes(password)
}

export const userUtils = {
  userSelectInput,
  userSimpleSelectInput,
  userAdminSelectInput,

  userResponseMap,
  userSimpleResponseMap,
  UserAdminResponseMap,

  isCommonPassword,
}
