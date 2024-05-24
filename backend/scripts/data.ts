import { faker } from "@faker-js/faker"
import { Project, ProjectScope, User } from "@prisma/client"
import bcrypt from "bcrypt"
import { randomInt } from "crypto"
import { v4 as uuid } from "uuid"
import languages from "../src/db/languages.json"

export type LangCode = keyof typeof languages

/** Hash for "Password123" */
const PASSWORD = bcrypt.hashSync("Password123", 10)

export type CreateUserSeed = User
export type CreateProjectSeed = Project & {
  languages: { id: string; code: LangCode }[]
}

export const hardcodedSampleUsers: CreateUserSeed[] = [
  {
    id: uuid(),
    firstName: "John",
    lastName: "Doe",
    bio: faker.lorem.paragraph(),
    isEmailConfirmed: false,
    email: "student@edu.turkuamk.fi",
    password: PASSWORD,
    privilege: "STUDENT",
    lastLogin: new Date(),
    profileIconId: null,
  },
  {
    id: uuid(),
    bio: faker.lorem.paragraph(),
    firstName: "Jane",
    lastName: "Smith",
    isEmailConfirmed: false,
    email: "admin@turkuamk.fi",
    password: PASSWORD,
    privilege: "ADMIN",
    lastLogin: new Date(),
    profileIconId: null,
  },
  {
    id: uuid(),
    bio: faker.lorem.paragraph(),
    firstName: "Joe",
    lastName: "Bloggs",
    email: "staff@turkuamk.fi",
    isEmailConfirmed: false,
    password: PASSWORD,
    privilege: "STAFF",
    lastLogin: new Date(),
    profileIconId: null,
  },
]

export const hardcodedProjects: CreateProjectSeed[] = [
  {
    id: uuid(),
    name: faker.science.chemicalElement().name,
    description: faker.lorem.paragraph(),
    scope: ProjectScope.INTERNAL,
    projectManagerId: null,
    projectOwnerId: hardcodedSampleUsers[2].id,
    status: "OPEN",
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
  { id: uuid(), name: "Developer", color: "1f437d" },
  { id: uuid(), name: "UI Designer", color: "451f7d" },
  { id: uuid(), name: "UX Designer", color: "7d1f46" },
]

export const hardcodedSkills = [
  { id: uuid(), name: "React.js", color: "1f437d" },
  { id: uuid(), name: "Node.js", color: "451f7d" },
  { id: uuid(), name: "Java", color: "7d1f46" },
  { id: uuid(), name: "JavaScript", color: "301f7d" },
  { id: uuid(), name: "Typescript", color: "1f5c7d" },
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
    }
  })
}
