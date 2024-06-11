import { faker } from "@faker-js/faker"
import {
  Course,
  Prisma,
  Privilege,
  Project,
  ProjectStatus,
  ProjectType,
  User,
  OpenPositionsOnProject,
} from "@prisma/client"
import bcrypt from "bcrypt"
import { v4 as uuid } from "uuid"

const PASSWORD = bcrypt.hashSync("password", 10)

export type CreateUserSeed = User
export type CreateOpenPositionSeed = OpenPositionsOnProject
export type CreateProjectSeed = Project & {
  languages: { id: string; code: string }[]
  projectPhases: Prisma.ProjectPhaseCreateWithoutProjectInput[]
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
    emailConfirmationToken: null,
    isAvailable: true,
    discordUsername: "student#1234",
    linkedInLink: "https://www.linkedin.com/",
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
    emailConfirmationToken: null,
    isAvailable: true,
    discordUsername: "pm#1234",
    linkedInLink: "https://www.linkedin.com/",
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
    emailConfirmationToken: null,
    isAvailable: true,
    discordUsername: "qa#1234",
    linkedInLink: "https://www.linkedin.com/",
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
    emailConfirmationToken: null,
    isAvailable: true,
    discordUsername: "some#1234",
    linkedInLink: "https://www.linkedin.com/",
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
    emailConfirmationToken: null,
    isAvailable: true,
    discordUsername: "admin#1234",
    linkedInLink: "https://www.linkedin.com/",
  },
  {
    id: uuid(),
    bio: faker.lorem.paragraph(),
    firstName: "Bill",
    lastName: "SUPER ADMIN",
    email: "superadmin@turkuamk.fi",
    isEmailConfirmed: true,
    password: PASSWORD,
    privilege: Privilege.TEACHER,
    lastLogin: new Date(),
    emailConfirmationToken: null,
    isAvailable: true,
    discordUsername: "teacher#1234",
    linkedInLink: "https://www.linkedin.com/",
  },
]

export const hardcodedProjects: CreateProjectSeed[] = [
  {
    id: uuid(),
    name: faker.science.chemicalElement().name,
    description: faker.lorem.paragraph(),
    type: ProjectType.INTERNAL,
    status: ProjectStatus.UPCOMING,
    startDate: new Date("2023-11-21"),
    endDate: new Date("2024-11-21"),
    projectPhases: [
      { id: uuid(), phase: 1, startDate: new Date("2023-11-21") },
    ],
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
  {
    id: uuid(),
    name: faker.science.chemicalElement().name,
    description: faker.lorem.paragraph(),
    type: ProjectType.EXTERNAL,
    status: ProjectStatus.COMPLETED,
    startDate: new Date("2023-01-21"),
    endDate: new Date("2024-11-21"),
    projectPhases: [
      { id: uuid(), phase: 4, startDate: new Date("2024-01-21") },
    ],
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
  {
    id: uuid(),
    name: faker.science.chemicalElement().name,
    description: faker.lorem.paragraph(),
    type: ProjectType.EXTERNAL,
    status: ProjectStatus.UPCOMING,
    startDate: new Date("2023-11-21"),
    endDate: new Date("2024-11-21"),
    projectPhases: [
      { id: uuid(), phase: 2, startDate: new Date("2023-12-30") },
    ],
    languages: [
      {
        id: uuid(),
        code: "en",
      },
    ],
    isUnderNDA: false,
  },
  {
    id: uuid(),
    name: faker.science.chemicalElement().name,
    description: faker.lorem.paragraph(),
    type: ProjectType.INTERNAL,
    status: ProjectStatus.ONGOING,
    startDate: new Date("2023-11-21"),
    endDate: new Date("2024-11-21"),
    projectPhases: [
      { id: uuid(), phase: 2, startDate: new Date("2023-12-30") },
    ],
    languages: [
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
  { id: uuid(), name: "Project Manager" },
  { id: uuid(), name: "Frontend Developer" },
  { id: uuid(), name: "Backend Developer" },
  { id: uuid(), name: "UI/UX Designer" },
]

export const hardcodedSkills = [
  { id: uuid(), name: "Leadership", roles: [hardcodedRoles[0].id] },
  { id: uuid(), name: "React.js", roles: [hardcodedRoles[1].id] },
  { id: uuid(), name: "Node.js", roles: [hardcodedRoles[2].id] },
  { id: uuid(), name: "Java", roles: [hardcodedRoles[2].id] },
  {
    id: uuid(),
    name: "JavaScript",
    roles: [hardcodedRoles[1].id, hardcodedRoles[2].id],
  },
  {
    id: uuid(),
    name: "Typescript",
    roles: [hardcodedRoles[1].id, hardcodedRoles[2].id],
  },
  {
    id: uuid(),
    name: "Figma",
    roles: [hardcodedRoles[3].id],
  },
]

export const hardcodedOpenPositions: CreateOpenPositionSeed[] = [
  {
    id: uuid(),
    count: 2,
    projectId: hardcodedProjects[0].id,
    roleId: hardcodedRoles[0].id,
    skillId: hardcodedSkills[0].id,
  },
  {
    id: uuid(),
    count: 4,
    projectId: hardcodedProjects[0].id,
    roleId: hardcodedRoles[1].id,
    skillId: hardcodedSkills[1].id,
  },
  {
    id: uuid(),
    count: 3,
    projectId: hardcodedProjects[0].id,
    roleId: hardcodedRoles[2].id,
    skillId: hardcodedSkills[2].id,
  },
  {
    id: uuid(),
    count: 1,
    projectId: hardcodedProjects[0].id,
    roleId: hardcodedRoles[3].id,
    skillId: hardcodedSkills[6].id,
  },
  {
    id: uuid(),
    count: 1,
    projectId: hardcodedProjects[1].id,
    roleId: hardcodedRoles[0].id,
    skillId: hardcodedSkills[0].id,
  },
  {
    id: uuid(),
    count: 4,
    projectId: hardcodedProjects[1].id,
    roleId: hardcodedRoles[1].id,
    skillId: hardcodedSkills[1].id,
  },
  {
    id: uuid(),
    count: 3,
    projectId: hardcodedProjects[2].id,
    roleId: hardcodedRoles[2].id,
    skillId: hardcodedSkills[2].id,
  },
  {
    id: uuid(),
    count: 1,
    projectId: hardcodedProjects[2].id,
    roleId: hardcodedRoles[3].id,
    skillId: hardcodedSkills[6].id,
  },
]

export const hardcodedCourse: CreateCourseSeed[] = [
  {
    id: uuid(),
    name: "Internship",
    isActive: true,
    isInternship: true,
    priorityIndex: 1,
    requiredHours: 270,
  },
  {
    id: uuid(),
    name: "Advanced ICT Projects",
    isActive: true,
    isInternship: false,
    priorityIndex: 2,
    requiredHours: 130,
  },
  {
    id: uuid(),
    name: "ICT Projects",
    isActive: true,
    isInternship: false,
    priorityIndex: 3,
    requiredHours: 110,
  },
  {
    id: uuid(),
    name: "Introduction to ICT Projects",
    isActive: false,
    isInternship: false,
    priorityIndex: 4,
    requiredHours: 83,
  },
  {
    id: uuid(),
    name: "Free Hours",
    isActive: false,
    isInternship: false,
    priorityIndex: 9,
    requiredHours: 0,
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
      emailConfirmationToken: null,
      discordUsername: null,
      linkedInLink: null,
      isAvailable: true,
    }
  })
}
