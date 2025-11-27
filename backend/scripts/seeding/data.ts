import { faker } from "@faker-js/faker"
import {
  $Enums,
  type Account,
  type ApplicationsOnProject,
  type Course,
  type ManagementOnUser,
  type Prisma,
  Privilege,
  type Project,
  type ProjectMemberPosition,
  ProjectStatus,
  ProjectType,
} from "@prisma/client"
import bcrypt from "bcrypt"
import { v4 as uuid } from "uuid"

const PASSWORD = bcrypt.hashSync("password", 10)

export type CreateUserSeed = Prisma.UserCreateInput & { account: Account }
export type CreateManagementOnUserSeed = ManagementOnUser
export type CreateSuperAdmin = Prisma.SudoCreateInput & {
  account: Omit<Account, "id">
}

export type CreateOpenPositionSeed =
  Prisma.OpenPositionsOnProjectUncheckedCreateInput
export type CreateMemberPositionSeed = ProjectMemberPosition
export type CreateProjectRolesSeed = ProjectMemberPosition
export type CreateProjectApplicationSeed = ApplicationsOnProject

export type CreateProjectSeed = Project & {
  languages: Prisma.LanguagesOnProjectCreateManyProjectInput[]
  projectPhases: Prisma.ProjectPhasesCreateWithoutProjectMemberInput[]
}
export type CreateCourseSeed = Course
export type CreateEventTypeSeed = {
  id: string
  name: string
  image: null
}
export type CreateEventSeed = Prisma.EventUncheckedCreateInput
export type CreateNotificationSeed = {
  id: string
  title: string
  content: string
  isRead: boolean
  userId: string
  createdAt: Date
  updatedAt: Date
}

function generateFakeStudents(
  amount: number
): Omit<CreateUserSeed, "isAvailable">[] {
  return Array.from({ length: amount }).map(() => {
    const randomFirstName = faker.person.firstName()
    const randomLastName = faker.person.lastName()
    const username = `${randomFirstName.toLowerCase()}.${randomLastName.toLowerCase()}@edu.turkuamk.fi`

    return {
      firstName: randomFirstName,
      lastName: randomLastName,
      bio: faker.lorem.sentences(2),
      account: {
        id: uuid(),
        isEmailConfirmed: false,
        username,
        password: PASSWORD,
        privilege: "STUDENT",
        lastLogin: new Date(),
        updatedAt: new Date(),
        createdAt: new Date(),
      },
      discordUsername: "discord",
      linkedInLink: "https://www.linkedin.com/",
    }
  })
}

function generateFakeProjects(
  amount: number
): Omit<CreateProjectSeed, "projectPhases">[] {
  const projectStatuses = [
    ProjectStatus.COMPLETED,
    ProjectStatus.ONGOING,
    ProjectStatus.UPCOMING,
  ]
  const projectType = [ProjectType.EXTERNAL, ProjectType.INTERNAL]

  const languages = [
    { lang: "FIN", name: "Finnish" },
    { lang: "ENG", name: "English" },
    { lang: "SWE", name: "Swedish" },
  ]

  return Array.from({ length: amount }).map(() => {
    const typeRandomizer = Math.floor(Math.random() * 2)
    const statusRandomizer = Math.floor(Math.random() * 3)
    const languageRandomizer = Math.floor(Math.random() * 3)
    const ndaRandomizer = Math.floor(Math.random() * 100)

    const startDate = new Date()
    const deadLine = new Date()
    let randomStartDate = new Date()
    let randomEndDate: Date | null = new Date()
    let randomDeadLine = new Date()
    const applicationDeadLine = new Date()
    let isUnderNDA = false
    const projectLanguages: { lang: string }[] = []
    if (languageRandomizer === 0) {
      projectLanguages.push(languages[0])
    } else if (languageRandomizer === 1) {
      projectLanguages.push(languages[1])
    } else {
      projectLanguages.push(languages[0])
      projectLanguages.push(languages[1])
    }

    if (ndaRandomizer <= 60) {
      isUnderNDA = true
    }

    if (statusRandomizer === 0) {
      randomStartDate = faker.date.between({
        from: startDate.setFullYear(startDate.getFullYear() - 2),
        to: new Date(),
      })
      applicationDeadLine.setMonth(randomStartDate.getMonth() + 2)
      randomEndDate = faker.date.between({
        from: randomStartDate,
        to: new Date(),
      })
      randomDeadLine = faker.date.between({
        from: startDate,
        to: new Date(),
      })
    } else {
      randomStartDate = faker.date.between({
        from: startDate.setFullYear(startDate.getFullYear() - 2),
        to: new Date(),
      })
      applicationDeadLine.setMonth(randomStartDate.getMonth() + 2)
      randomEndDate = null
      randomDeadLine = faker.date.between({
        from: startDate.setMonth(startDate.getMonth() + 6),
        to: deadLine.setMonth(startDate.getMonth() + 3),
      })
    }
    return {
      id: uuid(),
      projectOwner: faker.person.fullName(),
      name: faker.science.chemicalElement().name,
      description: faker.lorem.paragraph(),
      type: projectType[typeRandomizer],
      status: projectStatuses[statusRandomizer],
      startDate: randomStartDate,
      applicationDeadline: applicationDeadLine,
      endDate: randomEndDate,
      deadLine: randomDeadLine,
      languages: projectLanguages,
      isUnderNDA,
    }
  })
}

export function generateFakeOpenPositions(
  projects: { id: string }[],
  roles: { id: string }[]
) {
  const openPositions: {
    id: string
    projectId: string
    count: number
    roleId: string
  }[] = []

  for (const project of projects) {
    for (const role of roles) {
      if (role.id === "manager") {
        openPositions.push({
          id: faker.string.uuid(),
          projectId: project.id,
          count: 1,
          roleId: role.id,
        })
      } else {
        if (Math.random() < 0.5) {
          openPositions.push({
            id: faker.string.uuid(),
            projectId: project.id,
            count: Math.floor(Math.random() * 5 + 1),
            roleId: role.id,
          })
        }
      }
    }
  }
  return openPositions
}

export const hardCodedRandomizedProjects = generateFakeProjects(20)

export const hardcodedFakeUsers = generateFakeStudents(40)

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

export const hardcodedSampleUsers: Omit<CreateUserSeed, "isAvailable">[] = [
  {
    firstName: "Joe",
    lastName: "STUDENT",
    bio: faker.lorem.paragraph(),
    account: {
      id: "student",
      isEmailConfirmed: true,
      username: "student@edu.turkuamk.fi",
      password: PASSWORD,
      privilege: Privilege.STUDENT,
      lastLogin: new Date(),
      updatedAt: new Date(),
      createdAt: new Date(),
    },

    discordUsername: "student#1234",
    linkedInLink: "https://www.linkedin.com/",
  },
  {
    bio: faker.lorem.paragraph(),
    firstName: "Smith",
    lastName: "SM",
    account: {
      id: "scrum_master",
      isEmailConfirmed: true,
      username: "sm@edu.turkuamk.fi",
      password: PASSWORD,
      privilege: Privilege.SM,
      lastLogin: new Date(),
      updatedAt: new Date(),
      createdAt: new Date(),
    },

    discordUsername: "sm#1234",
    linkedInLink: "https://www.linkedin.com/",
  },
  {
    bio: faker.lorem.paragraph(),
    firstName: "Jane",
    lastName: "QA",
    account: {
      id: "qa",
      isEmailConfirmed: true,
      username: "qa@edu.turkuamk.fi",
      password: PASSWORD,
      privilege: Privilege.QA,
      lastLogin: new Date(),
      updatedAt: new Date(),
      createdAt: new Date(),
    },

    discordUsername: "qa#1234",
    linkedInLink: "https://www.linkedin.com/",
  },
  {
    bio: faker.lorem.paragraph(),
    firstName: "Michell",
    lastName: "SOME",
    account: {
      id: "some",
      isEmailConfirmed: true,
      username: "some@edu.turkuamk.fi",
      password: PASSWORD,
      privilege: Privilege.SOME,
      lastLogin: new Date(),
      updatedAt: new Date(),
      createdAt: new Date(),
    },

    discordUsername: "some#1234",
    linkedInLink: "https://www.linkedin.com/",
  },
  {
    bio: faker.lorem.paragraph(),
    firstName: "Candy",
    lastName: "ADMIN",
    account: {
      id: "admin",
      isEmailConfirmed: true,
      username: "admin@turkuamk.fi",
      password: PASSWORD,
      privilege: Privilege.ADMIN,
      lastLogin: new Date(),
      updatedAt: new Date(),
      createdAt: new Date(),
    },

    discordUsername: "admin#1234",
    linkedInLink: "https://www.linkedin.com/",
  },
  {
    bio: faker.lorem.paragraph(),
    firstName: "Bill",
    lastName: "TEACHER",
    account: {
      id: "teacher",
      isEmailConfirmed: true,
      username: "teacher@turkuamk.fi",
      password: PASSWORD,
      privilege: Privilege.TEACHER,
      lastLogin: new Date(),
      updatedAt: new Date(),
      createdAt: new Date(),
    },

    discordUsername: "teacher#1234",
    linkedInLink: "https://www.linkedin.com/",
  },
  {
    bio: faker.lorem.paragraph(),
    firstName: "Dick",
    lastName: "SUPERADMIN",
    account: {
      id: "super_admin",
      isEmailConfirmed: true,
      username: "superadmin@turkuamk.fi",
      password: PASSWORD,
      privilege: Privilege.SUPERADMIN,
      lastLogin: new Date(),
      updatedAt: new Date(),
      createdAt: new Date(),
    },
    discordUsername: "superadmin#1234",
    linkedInLink: "https://www.linkedin.com/",
  },
]

export const hardcodedManagementTeam: CreateManagementOnUserSeed[] = [
  {
    id: "management_01",
    title: "CEO",
    type: $Enums.ManagementOnUserType.CEO,
    startAt: new Date("2020-01-01"),
    endAt: null,
    userId: "admin",
  },
]

export const hardcodedProjects: Omit<CreateProjectSeed, "projectPhases">[] = [
  {
    id: "project_one",
    projectOwner: faker.person.fullName(),
    name: faker.science.chemicalElement().name,
    description: faker.lorem.paragraph(),
    type: ProjectType.INTERNAL,
    status: ProjectStatus.UPCOMING,
    startDate: faker.date.between({ from: "2025-1-1", to: Date.now() }),
    applicationDeadline: new Date("2023-12-21"),
    endDate: null,
    deadLine: new Date(),
    languages: [{ lang: "FIN" }, { lang: "ENG" }],

    isUnderNDA: false,
  },
  {
    id: "project_two",
    projectOwner: faker.person.fullName(),
    name: faker.science.chemicalElement().name,
    description: faker.lorem.paragraph(),
    type: ProjectType.EXTERNAL,
    status: ProjectStatus.COMPLETED,
    startDate: faker.date.between({ from: "2025-1-1", to: Date.now() }),
    applicationDeadline: new Date("2023-2-21"),
    endDate: new Date(Date.now() - 7),
    deadLine: new Date(),
    languages: [{ lang: "FIN" }, { lang: "ENG" }],

    isUnderNDA: true,
  },
  {
    id: "project_three",
    projectOwner: faker.person.fullName(),
    name: faker.science.chemicalElement().name,
    description: faker.lorem.paragraph(),
    type: ProjectType.EXTERNAL,
    status: ProjectStatus.UPCOMING,
    startDate: faker.date.between({ from: "2025-1-1", to: Date.now() }),
    applicationDeadline: new Date("2023-12-21"),
    endDate: null,
    deadLine: new Date(),
    languages: [{ lang: "FIN" }],

    isUnderNDA: false,
  },
  {
    id: "project_four",
    projectOwner: faker.person.fullName(),
    name: faker.science.chemicalElement().name,
    description: faker.lorem.paragraph(),
    type: ProjectType.INTERNAL,
    status: ProjectStatus.ONGOING,
    startDate: faker.date.between({ from: "2025-1-1", to: Date.now() }),
    endDate: null,
    applicationDeadline: new Date("2023-12-21"),
    deadLine: new Date(),
    languages: [{ lang: "ENG" }],

    isUnderNDA: false,
  },
]

export const hardcodedStudyTracks = [
  {
    id: "ptivis",
    shortName: "PTIVIS",
    fullName: "Tieto- ja viestintätekniikka",
  },
  { id: "ptiets", shortName: "PTIETS", fullName: "Tietojenkäsittely" },
  {
    id: "pinfos",
    shortName: "PINFOS",
    fullName: "Information and communications technology",
  },
  {
    id: "pinfok",
    shortName: "PINFOK",
    fullName: "Information and communications technology",
  },
]

export const hardcodedCompetenceTracks = [
  { id: "sepm", fullName: "Software engineering", shortName: "O" },
  { id: "gait", fullName: "Game technology", shortName: "P" },
  { id: "deai", fullName: "Data engineering", shortName: "I" },
  { id: "embo", fullName: "Embedded systems", shortName: "S" },
  { id: "ehea", fullName: "Health technology", shortName: "H" },
  { id: "dncs", fullName: "Cyber security", shortName: "T" },
  {
    id: "swis",
    fullName: "Software development and information systems",
    shortName: "swis",
  },
]

export const hardcodedRoles: Prisma.RoleCreateInput[] = [
  {
    id: "manager",
    name: "Scrum Master",
    roleType: {
      connectOrCreate: {
        where: { name: "Scrum_master" },
        create: { name: "Scrum_master" },
      },
    },
  },
  {
    id: "frontend",
    name: "Frontend Developer",
    roleType: {
      connectOrCreate: {
        where: { name: "Developer" },
        create: { name: "Developer" },
      },
    },
  },
  {
    id: "backend",
    name: "Backend Developer",
    roleType: {
      connectOrCreate: {
        where: { name: "Developer" },
        create: { name: "Developer" },
      },
    },
  },
  {
    id: "designer",
    name: "UI/UX Designer",
    roleType: {
      connectOrCreate: {
        where: { name: "Designer" },
        create: { name: "Designer" },
      },
    },
  },
  {
    id: "CEO",
    name: "theFirma CEO",
    roleType: {
      connectOrCreate: {
        where: { name: "Mini management" },
        create: { name: "Mini management" },
      },
    },
  },
  {
    id: "qa_mentor",
    name: "QA Mentor",
    roleType: {
      connectOrCreate: {
        where: { name: "Mentor" },
        create: { name: "Mentor" },
      },
    },
  },
  {
    id: "frontend_mentor",
    name: "Frontend Mentor",
    roleType: {
      connectOrCreate: {
        where: { name: "Mentor" },
        create: { name: "Mentor" },
      },
    },
  },
  {
    id: "backend_mentor",
    name: "Backend Mentor",
    roleType: {
      connectOrCreate: {
        where: { name: "Mentor" },
        create: { name: "Mentor" },
      },
    },
  },
  {
    id: "scrum_mentor",
    name: "Scrum Mentor",
    roleType: {
      connectOrCreate: {
        where: { name: "Mentor" },
        create: { name: "Mentor" },
      },
    },
  },
  {
    id: "design_mentor",
    name: "Design Mentor",
    roleType: {
      connectOrCreate: {
        where: { name: "Mentor" },
        create: { name: "Mentor" },
      },
    },
  },
]

export const hardcodedSkills = [
  {
    id: "leadership",
    name: "Leadership",
    type: $Enums.SkillType.SOFTSKILL,
  },
  {
    id: "react",
    name: "React.js",
    type: $Enums.SkillType.TECHNOLOGY,
  },
  {
    id: "node",
    name: "Node.js",
    type: $Enums.SkillType.TECHNOLOGY,
  },
  {
    id: "java",
    name: "Java",
    type: $Enums.SkillType.TECHNOLOGY,
  },
  {
    id: "javascript",
    name: "JavaScript",
    type: $Enums.SkillType.TECHNOLOGY,
  },
  {
    id: "typescript",
    name: "Typescript",
    type: $Enums.SkillType.TECHNOLOGY,
  },
  {
    id: "figma",
    name: "Figma",
    type: $Enums.SkillType.TECHNOLOGY,
  },
]

export const hardcodedCourse: Omit<
  CreateCourseSeed,
  "startDate" | "endDate"
>[] = [
  {
    id: "intern",
    name: "Internship",
    isActive: true,
    priorityIndex: 1,
    requiredHours: 270,
  },
  {
    id: "advanced",
    name: "Advanced ICT Projects",
    isActive: true,
    priorityIndex: 4,
    requiredHours: 130,
  },
  {
    id: "ICT",
    name: "ICT Projects",
    isActive: true,
    priorityIndex: 3,
    requiredHours: 110,
  },
  {
    id: "intro",
    name: "Introduction to ICT Projects",
    isActive: false,
    priorityIndex: 2,
    requiredHours: 83,
  },
  {
    id: "thesis",
    name: "Thesis",
    isActive: true,
    priorityIndex: 5,
    requiredHours: 400,
  },
  {
    id: "free_hours",
    name: "Free Hours",
    isActive: false,
    priorityIndex: 9,
    requiredHours: 0,
  },
]

export const hardcodedProjectMembers: Omit<
  CreateMemberPositionSeed,
  "projectPhaseId" | "roleId" | "id" | "projectId" | "phase"
>[] = [
  {
    userId: "scrum_master",
    joinedAt: new Date("2023-11-30"),
    leftAt: null,
  },
  {
    userId: "student",
    joinedAt: new Date("2023-11-30"),
    leftAt: null,
  },
]

export const hardCodedEventType: CreateEventTypeSeed[] = [
  { id: "BREAD-AND-GAMES", name: "BREAD-AND-GAMES", image: null },
  { id: "TECH-CLUB", name: "TECH-CLUB", image: null },
  { id: "GUEST-LECTURE", name: "GUEST-LECTURE", image: null },
  { id: "WORKSHOP", name: "WORKSHOP", image: null },
]

export const hardcodedEvents: Omit<CreateEventSeed, "startDate" | "endDate">[] =
  [
    {
      id: "bread_games",
      title: "Annual Bread and Games Event",
      description: "Join us for a day of fun and games!",
      location: "City Park",
      eventTypeId: hardCodedEventType[0].id,
    },
    {
      id: "tech_club",
      title: "Tech Club Hackathon",
      description: "A weekend of coding and innovation.",
      eventTypeId: hardCodedEventType[1].id,
      location: "Tech Hub",
    },
    {
      id: "guest_lecture",
      title: "Guest Lecture: Modern Technologies",
      description: "Learn about the latest advancements in technology.",
      eventTypeId: hardCodedEventType[2].id,
      location: "University Auditorium",
    },
    {
      id: "workshop",
      title: "Workshop: Introduction to Web Development",
      description: "Hands-on learning experience on building websites.",
      eventTypeId: hardCodedEventType[3].id,
      location: "Co-working Space",
    },
  ]

export const hardcodedNotifications: Omit<
  CreateNotificationSeed,
  "userId" | "id"
>[] = [
  {
    title: "Notification false",
    content: "This is the content.",
    isRead: false,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    title: "Notification true",
    content: "This is the content.",
    isRead: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
]
