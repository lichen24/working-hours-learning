import { Prisma } from "@prisma/client"
import * as fs from "fs/promises"
import path from "path"
import env from "../../utils/env"

type PrismaAccountPayload = Prisma.AccountGetPayload<{
  select: typeof accountSelectInput
}>

type PrismaAccountSimplePayload = Prisma.AccountGetPayload<{
  select: typeof accountSimpleSelectInput
}>

type PrismaAccountAdminPayload = Prisma.AccountGetPayload<{
  select: typeof accountAdminSelectInput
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

const accountResponseMap = (
  account: PrismaAccountPayload,
  isIntern: boolean
) => {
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
    isIntern,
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
      hasGraduated: account.user?.studentProfile.graduationDate,
      enrollmentYear: account.user?.studentProfile.enrollmentYear,
      studyTrack: account.user?.studentProfile.studyTrack?.fullName,
      competenceTrack: account.user?.studentProfile.competenceTrack?.fullName,
    },
  }
}

const accountSimpleResponseMap = (
  account: PrismaAccountSimplePayload,
  isIntern: boolean
) => {
  return {
    // Basic information
    id: account.user?.id,
    firstName: account.user?.firstName,
    lastName: account.user?.lastName,
    username: account.username,

    // Profile
    profileImage: `${env.BACKEND_HOST}/api/v1/user/image/${account.user?.id}`,

    // Misc
    isIntern,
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
const UserAdminResponseMap = (account: PrismaAccountAdminPayload) => {
  return {
    id: account.user?.id,
    firstName: account.user?.firstName,
    lastName: account.user?.lastName,
    username: account.username,
    isAvailable: account.user?.isAvailable,
    studyTrack: account.user?.studentProfile?.studyTrack,
    course: account.user?.coursesOnStudent,
    graduation: account.user?.studentProfile?.graduationDate,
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
  UserAdminResponseMap,

  isCommonPassword,
}
