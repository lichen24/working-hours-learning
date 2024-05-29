import { faker } from "@faker-js/faker"
import {
  Privilege,
  Project,
  ProjectScope,
  ProjectStatus,
  User,
  Course,
} from "@prisma/client"
import bcrypt from "bcrypt"
import { randomInt } from "crypto"
import { v4 as uuid } from "uuid"
import languages from "../../src/db/languages.json"

export type LangCode = keyof typeof languages

const PASSWORD = bcrypt.hashSync("password", 10)

export type CreateUserSeed = User
export type CreateProjectSeed = Project & {
  languages: { id: string; code: LangCode }[]
}
export type CreateCourseSeed = Course

export const hardcodedSampleUsers: CreateUserSeed[] = [
  {
    id: uuid(),
    firstName: "Joe",
    lastName: "STUDENT",
    bio: faker.lorem.paragraph(),
    isEmailConfirmed: true,
    email: "student@edu.turkuamk.fi",
    password: PASSWORD,
    privilege: Privilege.STUDENT,
    lastLogin: new Date(),
    profileIconId: null,
    emailConfirmationToken: null,
  },
  {
    id: uuid(),
    bio: faker.lorem.paragraph(),
    firstName: "Smith",
    lastName: "PM",
    isEmailConfirmed: true,
    email: "pm@edu.turkuamk.fi",
    password: PASSWORD,
    privilege: Privilege.PM,
    lastLogin: new Date(),
    profileIconId: null,
    emailConfirmationToken: null,
  },
  {
    id: uuid(),
    bio: faker.lorem.paragraph(),
    firstName: "Jane",
    lastName: "QA",
    isEmailConfirmed: true,
    email: "qa@edu.turkuamk.fi",
    password: PASSWORD,
    privilege: Privilege.QA,
    lastLogin: new Date(),
    profileIconId: null,
    emailConfirmationToken: null,
  },
  {
    id: uuid(),
    bio: faker.lorem.paragraph(),
    firstName: "Michell",
    lastName: "SOME",
    isEmailConfirmed: true,
    email: "some@edu.turkuamk.fi",
    password: PASSWORD,
    privilege: Privilege.SOME,
    lastLogin: new Date(),
    profileIconId: null,
    emailConfirmationToken: null,
  },
  {
    id: uuid(),
    bio: faker.lorem.paragraph(),
    firstName: "Candy",
    lastName: "ADMIN",
    isEmailConfirmed: true,
    email: "admin@turkuamk.fi",
    password: PASSWORD,
    privilege: Privilege.ADMIN,
    lastLogin: new Date(),
    profileIconId: null,
    emailConfirmationToken: null,
  },
  {
    id: uuid(),
    bio: faker.lorem.paragraph(),
    firstName: "Bill",
    lastName: "SUPER ADMIN",
    email: "superadmin@turkuamk.fi",
    isEmailConfirmed: true,
    password: PASSWORD,
    privilege: Privilege.SUPER_ADMIN,
    lastLogin: new Date(),
    profileIconId: null,
    emailConfirmationToken: null,
  },
]

export const hardcodedProjects: CreateProjectSeed[] = [
  {
    id: uuid(),
    name: faker.science.chemicalElement().name,
    description: faker.lorem.paragraph(),
    scope: ProjectScope.INTERNAL,
    projectManagerId: null,
    projectOwnerId: hardcodedSampleUsers[4].id,
    status: ProjectStatus.OPEN,
    startDate: new Date("2023-11-21"),
    endDate: new Date("2023-11-21"),
    logoId: null,
    projectPhase: randomInt(0, 3),
    languages: [
      {
        id: uuid(),
        code: "fi",
      },
      {
        id: uuid(),
        code: "en",
      },
    ],
    isUnderNDA: false,
  },
]

export const hardcodedStudyTracks = [
  { id: uuid(), name: "PTIVIS" },
  { id: uuid(), name: "PTIETS" },
  { id: uuid(), name: "TIKOS" },
]

export const hardcodedCompetenceTracks = [
  { id: uuid(), name: "SEPM" },
  { id: uuid(), name: "GAIT" },
]

export const hardcodedRoles = [
  { id: uuid(), name: "Developer" },
  { id: uuid(), name: "UI Designer" },
  { id: uuid(), name: "UX Designer" },
]

export const hardcodedSkills = [
  { id: uuid(), name: "React.js" },
  { id: uuid(), name: "Node.js" },
  { id: uuid(), name: "Java" },
  { id: uuid(), name: "JavaScript" },
  { id: uuid(), name: "Typescript" },
]

export const hardcodedCourse: CreateCourseSeed[] = [
  {
    id: uuid(),
    name: "Internship",
    isActive: true,
  },
]

export function generateFakeStudents(amount: number): CreateUserSeed[] {
  return Array.from({ length: amount }).map(() => {
    const randomFirstName = faker.person.firstName()
    const randomLastName = faker.person.lastName()
    const email = `${randomFirstName.toLowerCase()}.${randomLastName.toLowerCase()}@edu.turkuamk.fi`

    return {
      id: uuid(),
      bio: "",
      firstName: randomFirstName,
      lastName: randomLastName,
      email,
      isEmailConfirmed: false,
      password: PASSWORD,
      privilege: "STUDENT",
      lastLogin: new Date(),
      profileIconId: null,
      emailConfirmationToken: null,
    }
  })
}
