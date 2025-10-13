import { Prisma, Privilege } from "@prisma/client"
import { Request } from "express"
import * as fs from "fs/promises"
import path from "path"
import env from "../../utils/env"

type PrismaAccountPayload = Prisma.AccountGetPayload<{
  select: typeof accountSelectInput
}>

type PrismaAccountSimplePayload = Prisma.AccountGetPayload<{
  select: typeof accountSimpleSelectInput
}>

const accountSelectInput = Prisma.validator<Prisma.AccountSelect>()({
  // Basic info
  id: true,
  username: true,
  privilege: true,
  lastLogin: true,
  user: {
    select: {
      id: true,
      firstName: true,
      lastName: true,
      discordUsername: true,
      linkedInLink: true,
      isAvailable: true,
      bio: true,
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
      studentProfile: {
        select: {
          graduationDate: true,
          studentId: true,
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
    },
  },
})

const accountSimpleSelectInput = Prisma.validator<Prisma.AccountSelect>()({
  id: true,
  username: true,
  privilege: true,
  lastLogin: true,
  user: {
    select: {
      id: true,
      firstName: true,
      lastName: true,
      studentProfile: {
        select: {
          graduationDate: true,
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
    },
  },
})

const accountAdminSelectInput = Prisma.validator<Prisma.AccountSelect>()({
  id: true,
  username: true,

  user: {
    select: {
      id: true,
      firstName: true,
      lastName: true,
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
          graduationDate: true,
        },
      },
    },
  },
})

const accountResponseMap = (account: PrismaAccountPayload, req: Request) => {
  const studentId =
    req.user?.privilege === Privilege.TEACHER
      ? account.user?.studentProfile?.studentId
      : req.user?.userId === account.id
        ? account.user?.studentProfile?.studentId
        : "-"

  return {
    // Basic information
    id: account.id,
    firstName: account.user?.firstName,
    lastName: account.user?.lastName,
    username: account.username,

    // Socials
    discord: account.user?.discordUsername,
    linkedIn: account.user?.linkedInLink,

    // Profile
    bio: account.user?.bio,
    profileImage: `${env.BACKEND_HOST}/api/v1/user/image/${account.user?.id}`,
    isAvailable: account.user?.isAvailable,

    // Misc
    privilege: account.privilege,
    lastLogin: account.lastLogin,

    // Roles
    roles: account.user?.roles.map((role) => ({
      id: role.role.id,
      name: role.role.name,
      isInterested: role.isInterested,
    })),

    // Skills
    skills: account.user?.skills.map((skill) => ({
      id: skill.skill.id,
      name: skill.skill.name,
      wantToLearn: skill.wantToLearn,
    })),

    // Student profile | user.studentProfile && {} is used to prevent null errors
    studentProfile: account.user?.studentProfile && {
      graduationDate: account.user?.studentProfile.graduationDate,
      enrollmentYear: account.user?.studentProfile.enrollmentYear,
      studyTrack: account.user?.studentProfile.studyTrack?.fullName,
      competenceTrack: account.user?.studentProfile.competenceTrack?.fullName,
      studentId: studentId,
    },
  }
}

const accountSimpleResponseMap = (account: PrismaAccountSimplePayload) => {
  return {
    // Basic information
    id: account.user?.id,
    firstName: account.user?.firstName,
    lastName: account.user?.lastName,
    username: account.username,

    // Profile
    profileImage: `${env.BACKEND_HOST}/api/v1/user/image/${account.user?.id}`,

    // Misc
    privilege: account.privilege,
    lastLogin: account.lastLogin,

    // Student profile | user.studentProfile && {} is used to prevent null errors
    studentProfile: account.user?.studentProfile && {
      graduationDate: account.user?.studentProfile.graduationDate,
      enrollmentYear: account.user?.studentProfile.enrollmentYear,
      studyTrack: account.user?.studentProfile.studyTrack?.fullName,
      competenceTrack: account.user?.studentProfile.competenceTrack?.fullName,
    },
  }
}

const isCommonPassword = async (password: string) => {
  const filename = path.join(process.cwd(), "assets", "common_passwords.txt")
  const contents = await fs.readFile(filename, "utf-8")
  return contents.includes(password)
}

export const userUtils = {
  accountSelectInput,
  accountSimpleSelectInput,
  accountAdminSelectInput,

  accountResponseMap,
  accountSimpleResponseMap,
  isCommonPassword,
}
