import { faker } from "@faker-js/faker"
import { Account, Prisma } from "@prisma/client"

export type CreateUserSeed = Prisma.UserCreateInput & {
  account: Omit<Account, "id">
}
export type CreateSuperAdmin = Prisma.SudoCreateInput & {
  account: Omit<Account, "id">
}

export const superAdminDeliveryAddress = {
  email: "miika.lahtinen@edu.turkuamk.fi",
}

export const hardcodedAccounts: CreateUserSeed[] = [
  {
    firstName: "Lauri",
    lastName: "Kodisoja",
    discordUsername: null,
    linkedInLink: null,
    bio: "CEO of TheFIRMA",
    isAvailable: false,
    updatedAt: new Date(),
    account: {
      isEmailConfirmed: true,
      username: "lauri.kodisoja@edu.turkuamk.fi",
      password: faker.internet.password({ length: 15 }),
      privilege: "ADMIN",
      lastLogin: null,
      updatedAt: new Date(),
      createdAt: new Date(),
    },
  },
  {
    firstName: "Roope",
    lastName: "Lehtinen",
    discordUsername: null,
    linkedInLink: null,
    bio: "Project worker of TheFIRMA",
    isAvailable: false,
    updatedAt: new Date(),
    account: {
      isEmailConfirmed: true,
      username: "roope.lehtinen@turkuamk.fi",
      password: faker.internet.password({ length: 15 }),
      privilege: "TEACHER",
      lastLogin: null,
      updatedAt: new Date(),
      createdAt: new Date(),
    },
  },
]

export const hardCodedSuperAdmin: CreateSuperAdmin = {
  account: {
    isEmailConfirmed: true,
    username: faker.internet.userName(),
    password: faker.internet.password({ length: 39 }),
    privilege: "SUPERADMIN",
    lastLogin: null,
    updatedAt: new Date(),
    createdAt: new Date(),
  },
}

export const hardCodedCourses: Prisma.CourseCreateInput[] = [
  {
    name: "Internship",
    isActive: true,
    requiredHours: 270,
  },
  {
    name: "Voluntary studies",
    isActive: true,
    requiredHours: 0,
  },
]

export const hardCodedProject: Prisma.ProjectCreateInput = {
  name: "Project Gate 2.0",
  description:
    "Project gate 2.0 is an important project to help future students.",
  status: "ONGOING",
  isUnderNDA: false,
  projectOwner: "Lauri Kodisoja",
  startDate: new Date(),
  deadLine: "2025-12-30T12:02:08.079Z",
}
