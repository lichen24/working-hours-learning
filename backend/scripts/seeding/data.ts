import { faker } from "@faker-js/faker"
import {
  ApplicationStatus,
  ApplicationsOnProject,
  Course,
  EventType,
  ManagementOnUser,
  OpenPositionsOnProject,
  PeerAssessment,
  Prisma,
  Privilege,
  Project,
  ProjectMemberPosition,
  ProjectStatus,
  ProjectType,
  ProjectWeek,
  ProjectWork,
  RoleType,
  RolesOnProjectMembers,
  SelfAssessment,
  Semester,
  User,
  WorkType,
} from "@prisma/client"
import bcrypt from "bcrypt"
import { v4 as uuid } from "uuid"
import { randomItem } from "./utils"

const PASSWORD = bcrypt.hashSync("password", 10)

export type CreateUserSeed = Omit<User, "updatedAt">
export type CreateManagementOnUserSeed = ManagementOnUser
export type CreateOpenPositionSeed = OpenPositionsOnProject
export type CreateMemberPositionSeed = ProjectMemberPosition & {
  roles: string[]
}
export type CreateProjectRolesSeed = RolesOnProjectMembers
export type CreateProjectApplicationSeed = ApplicationsOnProject
export type CreatePeerAssessmentSeed = PeerAssessment
export type CreateSelfAssessmentSeed = SelfAssessment
export type CreateProjectWorkSeed = ProjectWork
export type CreateProjectWeekSeed = ProjectWeek
export type CreateProjectSeed = Project & {
  languages: string[]
  projectPhases: Prisma.ProjectPhaseCreateWithoutProjectInput[]
}
export type CreateCourseSeed = Course
export type CreateEventSeed = {
  id: string
  title: string
  description: string
  type: EventType
  location: string
  startDate: Date
  endDate: Date | null
}
export type CreateNotificationSeed = {
  id: string
  title: string
  content: string
  isRead: boolean
  userId?: string
  createdAt: Date
  updatedAt: Date
}

function generateFakeStudents(amount: number): CreateUserSeed[] {
  return Array.from({ length: amount }).map(() => {
    const randomFirstName = faker.person.firstName()
    const randomLastName = faker.person.lastName()
    const email = `${randomFirstName.toLowerCase()}.${randomLastName.toLowerCase()}@edu.turkuamk.fi`

    return {
      id: uuid(),
      firstName: randomFirstName,
      lastName: randomLastName,
      bio: faker.lorem.sentences(2),
      isEmailConfirmed: false,
      email,
      password: PASSWORD,
      privilege: "STUDENT",
      lastLogin: new Date(),
      emailConfirmationToken: null,
      isAvailable: true,
      discordUsername: "discord",
      linkedInLink: "https://www.linkedin.com/",
    }
  })
}

export const hardcodedFakeUsers = generateFakeStudents(40)

export const hardcodedSampleUsers: CreateUserSeed[] = [
  {
    id: "student",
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
    id: "project_manager",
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
    id: "qa",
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
    id: "some",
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
    id: "admin",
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
    id: "teacher",
    bio: faker.lorem.paragraph(),
    firstName: "Bill",
    lastName: "TEACHER",
    email: "teacher@turkuamk.fi",
    isEmailConfirmed: true,
    password: PASSWORD,
    privilege: Privilege.TEACHER,
    lastLogin: new Date(),
    emailConfirmationToken: null,
    isAvailable: true,
    discordUsername: "teacher#1234",
    linkedInLink: "https://www.linkedin.com/",
  },
  {
    id: "super_admin",
    bio: faker.lorem.paragraph(),
    firstName: "Dick",
    lastName: "SUPERADMIN",
    email: "superadmin@turkuamk.fi",
    isEmailConfirmed: true,
    password: PASSWORD,
    privilege: Privilege.SUPERADMIN,
    lastLogin: new Date(),
    emailConfirmationToken: null,
    isAvailable: true,
    discordUsername: "superadmin#1234",
    linkedInLink: "https://www.linkedin.com/",
  },
]

export const hardcodedManagementTeam: CreateManagementOnUserSeed[] = [
  {
    id: "management_01",
    title: "CEO",
    startAt: new Date("2020-01-01"),
    endAt: null,
    userId: "admin",
  },
]

export const hardcodedProjects: CreateProjectSeed[] = [
  {
    id: "project_one",
    name: faker.science.chemicalElement().name,
    description: faker.lorem.paragraph(),
    type: ProjectType.INTERNAL,
    status: ProjectStatus.UPCOMING,
    startDate: new Date("2023-11-21"),
    endDate: new Date("2024-11-21"),
    projectPhases: [
      {
        id: "project_one_phase_one",
        phase: 1,
        startDate: new Date("2023-11-21"),
      },
    ],
    languages: ["fin", "eng"],
    isUnderNDA: false,
  },
  {
    id: "project_two",
    name: faker.science.chemicalElement().name,
    description: faker.lorem.paragraph(),
    type: ProjectType.EXTERNAL,
    status: ProjectStatus.COMPLETED,
    startDate: new Date("2023-01-21"),
    endDate: new Date("2024-11-21"),
    projectPhases: [
      {
        id: "project_two_phase_one",
        phase: 1,
        startDate: new Date("2024-01-21"),
      },
    ],
    languages: ["fin", "eng"],
    isUnderNDA: true,
  },
  {
    id: "project_three",
    name: faker.science.chemicalElement().name,
    description: faker.lorem.paragraph(),
    type: ProjectType.EXTERNAL,
    status: ProjectStatus.UPCOMING,
    startDate: new Date("2023-11-21"),
    endDate: null,
    projectPhases: [
      {
        id: "project_three_phase_one",
        phase: 1,
        startDate: new Date("2023-12-30"),
      },
    ],
    languages: ["eng"],
    isUnderNDA: false,
  },
  {
    id: "project_four",
    name: faker.science.chemicalElement().name,
    description: faker.lorem.paragraph(),
    type: ProjectType.INTERNAL,
    status: ProjectStatus.ONGOING,
    startDate: new Date("2023-11-21"),
    endDate: new Date("2024-11-21"),
    projectPhases: [
      {
        id: "project_four_phase_one",
        phase: 1,
        startDate: new Date("2023-12-30"),
      },
    ],
    languages: ["fin"],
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
]

export const hardcodedRoles = [
  { id: "manager", name: "Project Manager", type: RoleType.PM },
  { id: "frontend", name: "Frontend Developer", type: RoleType.DEVELOPER },
  { id: "backend", name: "Backend Developer", type: RoleType.DEVELOPER },
  { id: "designer", name: "UI/UX Designer", type: RoleType.DESIGNER },
]

export const hardcodedSkills = [
  { id: "leadership", name: "Leadership", roles: [hardcodedRoles[0].id] },
  { id: "react", name: "React.js", roles: [hardcodedRoles[1].id] },
  { id: "node", name: "Node.js", roles: [hardcodedRoles[2].id] },
  { id: "java", name: "Java", roles: [hardcodedRoles[2].id] },
  {
    id: "javascript",
    name: "JavaScript",
    roles: [hardcodedRoles[1].id, hardcodedRoles[2].id],
  },
  {
    id: "typescript",
    name: "Typescript",
    roles: [hardcodedRoles[1].id, hardcodedRoles[2].id],
  },
  {
    id: "figma",
    name: "Figma",
    roles: [hardcodedRoles[3].id],
  },
]

export const hardcodedOpenPositions: CreateOpenPositionSeed[] = [
  {
    id: "project_one_open_manager",
    count: 2,
    projectId: hardcodedProjects[0].id,
    roleId: hardcodedRoles[0].id,
    skillId: hardcodedSkills[0].id,
  },
  {
    id: "project_one_open_front",
    count: 4,
    projectId: hardcodedProjects[0].id,
    roleId: hardcodedRoles[1].id,
    skillId: hardcodedSkills[1].id,
  },
  {
    id: "project_one_open_back",
    count: 3,
    projectId: hardcodedProjects[0].id,
    roleId: hardcodedRoles[2].id,
    skillId: hardcodedSkills[2].id,
  },
  {
    id: "project_one_open_design",
    count: 1,
    projectId: hardcodedProjects[0].id,
    roleId: hardcodedRoles[3].id,
    skillId: hardcodedSkills[6].id,
  },
  {
    id: "project_two_open_manager",
    count: 1,
    projectId: hardcodedProjects[1].id,
    roleId: hardcodedRoles[0].id,
    skillId: hardcodedSkills[0].id,
  },
  {
    id: "project_two_open_front",
    count: 4,
    projectId: hardcodedProjects[1].id,
    roleId: hardcodedRoles[1].id,
    skillId: hardcodedSkills[1].id,
  },
  {
    id: "project_three_open_back",
    count: 3,
    projectId: hardcodedProjects[2].id,
    roleId: hardcodedRoles[2].id,
    skillId: hardcodedSkills[2].id,
  },
  {
    id: "project_three_open_design",
    count: 1,
    projectId: hardcodedProjects[2].id,
    roleId: hardcodedRoles[3].id,
    skillId: hardcodedSkills[6].id,
  },
]

export const hardcodedCourse: CreateCourseSeed[] = [
  {
    id: "intern",
    name: "Internship",
    isActive: true,
    isInternship: true,
    priorityIndex: 1,
    requiredHours: 270,
  },
  {
    id: "advanced",
    name: "Advanced ICT Projects",
    isActive: true,
    isInternship: false,
    priorityIndex: 2,
    requiredHours: 130,
  },
  {
    id: "ICT",
    name: "ICT Projects",
    isActive: true,
    isInternship: false,
    priorityIndex: 3,
    requiredHours: 110,
  },
  {
    id: "intro",
    name: "Introduction to ICT Projects",
    isActive: false,
    isInternship: false,
    priorityIndex: 4,
    requiredHours: 83,
  },
  {
    id: "thesis",
    name: "Thesis",
    isActive: true,
    isInternship: false,
    priorityIndex: 5,
    requiredHours: 400,
  },
  {
    id: "free_hours",
    name: "Free Hours",
    isActive: false,
    isInternship: false,
    priorityIndex: 9,
    requiredHours: 0,
  },
  {
    id: "no_course",
    name: "Not on a course",
    isActive: false,
    isInternship: false,
    priorityIndex: 99,
    requiredHours: 0,
  },
]

const getRandomRoles = () => {
  const roles = ["frontend", "backend", "designer"]
  const shuffledRoles = roles.sort(() => 0.5 - Math.random())
  return shuffledRoles.slice(0, 2)
}

export const hardcodedProjectPositions: CreateMemberPositionSeed[] = []
for (const project of hardcodedProjects) {
  hardcodedProjectPositions.push({
    id: `${project.id}_manager`,
    userId: "project_manager",
    projectPhaseId: project.projectPhases[0].id!,
    joinedAt: new Date("2023-11-30"),
    leftAt: null,
    roles: ["manager"],
  })

  hardcodedProjectPositions.push({
    id: `${project.id}_student`,
    userId: "student",
    projectPhaseId: project.projectPhases[0].id!,
    joinedAt: new Date("2023-11-30"),
    leftAt: null,
    roles: getRandomRoles(),
  })

  for (let i = 0; i < 4; i++) {
    const randomUser = randomItem(hardcodedFakeUsers)

    hardcodedProjectPositions.push({
      id: uuid(),
      userId: randomUser.id,
      projectPhaseId: project.projectPhases[0].id!,
      joinedAt: new Date("2023-11-30"),
      leftAt: null,
      roles: getRandomRoles(),
    })
  }
}

export const hardcodedProjectApplications: CreateProjectApplicationSeed[] = [
  {
    id: "",
    priority: 1,
    status: ApplicationStatus.OPEN,
    body: faker.lorem.sentences(2),
    appliedAt: new Date("2023-11-20"),
    applicantId: uuid(),
    projectId: "",
    roleId: "",
  },
  {
    id: "",
    priority: 2,
    body: faker.lorem.sentences(2),
    status: ApplicationStatus.ACCEPTED,
    appliedAt: new Date("2023-10-29"),
    applicantId: uuid(),
    projectId: "",
    roleId: "",
  },
  {
    id: "",
    priority: 3,
    body: faker.lorem.sentences(2),
    status: ApplicationStatus.REJECTED,
    appliedAt: new Date("2023-12-01"),
    applicantId: uuid(),
    projectId: "",
    roleId: "",
  },
]

export const hardcodedPlayBookEntries = [
  {
    id: "intern_autumn",
    semester: Semester.AUTUMN,
    isIntern: true,
    accepted: false,
    internshipLength: 7,
    courseId: hardcodedCourse[0].id,
    studentId: uuid(),
    createdAt: new Date("2023-09-20"),
  },
  {
    id: "intern_spring",
    semester: Semester.SPRING,
    isIntern: true,
    accepted: true,
    internshipLength: 7,
    courseId: hardcodedCourse[0].id,
    studentId: uuid(),
    createdAt: new Date("2024-01-20"),
  },
  {
    id: "intern_summer",
    semester: Semester.SUMMER,
    isIntern: true,
    accepted: false,
    internshipLength: 14,
    courseId: hardcodedCourse[0].id,
    studentId: uuid(),
    createdAt: new Date("2024-05-10"),
  },
  {
    id: "student_spring",
    semester: Semester.SPRING,
    isIntern: false,
    accepted: false,
    internshipLength: 0,
    courseId: hardcodedCourse[1].id,
    studentId: uuid(),
    createdAt: new Date("2024-02-20"),
  },
  {
    id: "student_autumn",
    semester: Semester.AUTUMN,
    isIntern: false,
    accepted: true,
    internshipLength: 0,
    courseId: hardcodedCourse[3].id,
    studentId: uuid(),
    createdAt: new Date("2023-10-01"),
  },
  {
    id: "student_summer",
    semester: Semester.SUMMER,
    isIntern: false,
    accepted: true,
    internshipLength: 0,
    courseId: hardcodedCourse[2].id,
    studentId: uuid(),
    createdAt: new Date("2024-06-10"),
  },
  {
    id: "student_free_hours",
    semester: Semester.SUMMER,
    isIntern: false,
    accepted: true,
    internshipLength: 0,
    courseId: hardcodedCourse[4].id,
    studentId: uuid(),
    createdAt: new Date("2024-06-01"),
  },
]

export const hardcodedProjectSkills = [
  {
    projectId: hardcodedProjects[0].id,
    skillId: hardcodedSkills[0].id,
  },
  {
    projectId: hardcodedProjects[0].id,
    skillId: hardcodedSkills[1].id,
  },
  {
    projectId: hardcodedProjects[1].id,
    skillId: hardcodedSkills[3].id,
  },
  {
    projectId: hardcodedProjects[1].id,
    skillId: hardcodedSkills[4].id,
  },
  {
    projectId: hardcodedProjects[2].id,
    skillId: hardcodedSkills[2].id,
  },
  {
    projectId: hardcodedProjects[2].id,
    skillId: hardcodedSkills[5].id,
  },
  {
    projectId: hardcodedProjects[3].id,
    skillId: hardcodedSkills[4].id,
  },
  {
    projectId: hardcodedProjects[3].id,
    skillId: hardcodedSkills[6].id,
  },
]

export const hardcodedProjectWeeks: CreateProjectWeekSeed[] = [
  {
    weekId: uuid(),
    userId: uuid(),
    projectId: hardcodedProjects[0].id,
    courseId: hardcodedCourse[0].id,
    week: 50,
    createdAt: new Date("2024-01-20"),
    updatedAt: new Date("2024-01-21"),
    adminsComment: "",
    accepted: false,
    sent: false,
  },
]

export const hardcodedProjectWorks: CreateProjectWorkSeed[] = [
  {
    id: uuid(),
    projectId: hardcodedProjects[0].id,
    weekId: "",
    courseId: hardcodedCourse[0].id,
    userId: uuid(),
    workType: WorkType.ONSITE,
    roleId: hardcodedRoles[0].id,
    workDescription: "I have worked",
    startTime: new Date("2024-01-20 08:00:00"),
    endTime: new Date("2024-01-20 16:00:00"),
    workDuration: 480,
    accepted: false,
    sent: false,
    adminsComment: "",
  },
]

export const hardcodedUserRoles = [
  { userId: uuid(), roleId: hardcodedRoles[0].id, isInterested: true },
  { userId: uuid(), roleId: hardcodedRoles[1].id, isInterested: false },
  { userId: uuid(), roleId: hardcodedRoles[2].id, isInterested: true },
  { userId: uuid(), roleId: hardcodedRoles[3].id, isInterested: false },
]

export const hardcodedUserSkills = [
  { userId: uuid(), skillId: hardcodedSkills[0].id, wantToLearn: true },
  { userId: uuid(), skillId: hardcodedSkills[1].id, wantToLearn: false },
  { userId: uuid(), skillId: hardcodedSkills[2].id, wantToLearn: true },
  { userId: uuid(), skillId: hardcodedSkills[3].id, wantToLearn: false },
]

export const hardcodedSelfAssessments: CreateSelfAssessmentSeed[] = [
  {
    id: "self_assessment ",
    userId: uuid(),
    courseId: hardcodedCourse[0].id,
    projectId: hardcodedProjects[0].id,
    aboutText: "I am a motivated and detail-oriented team player.",
    mainTaskText: "My main tasks included research and data analysis.",
    outcomeText:
      "The outcome was a comprehensive report that contributed to the project's success.",
    goalsText:
      "My goals were to enhance my research skills and contribute meaningfully to the project.",
    goalOneGrade: 4,
    elaborateOneText:
      "I conducted thorough research and analysis, providing valuable insights.",
    goalTwoGrade: 3,
    elaborateTwoText:
      "I could improve my time management to allocate more time for critical tasks.",
    goalThreeGrade: 5,
    elaborateThreeText:
      "I successfully collaborated with team members to achieve project milestones.",
    activityGrade: 4,
    timeGrade: 3,
    presenceGrade: 5,
    overallGrade: 4,
    overallText:
      "Overall, I am pleased with my contributions, but there is room for improvement in time management.",
    freeWord:
      "I am eager to continue learning and contributing to future projects.",
  },
  {
    id: "self_assessment ",
    userId: uuid(),
    courseId: hardcodedCourse[1].id,
    projectId: hardcodedProjects[1].id,
    aboutText: "I am a proactive team player with strong communication skills.",
    mainTaskText: "I led the development of the project's frontend components.",
    outcomeText:
      "We successfully delivered a user-friendly interface that met all requirements.",
    goalsText:
      "My goal was to enhance my leadership skills and deliver a high-quality frontend solution.",
    goalOneGrade: 5,
    elaborateOneText:
      "I effectively coordinated with backend developers and designers to ensure seamless integration.",
    goalTwoGrade: 4,
    elaborateTwoText:
      "Improving my time management could have allowed me to implement additional features.",
    goalThreeGrade: 5,
    elaborateThreeText:
      "I received positive feedback from team members for my collaborative approach.",
    activityGrade: 5,
    timeGrade: 4,
    presenceGrade: 5,
    overallGrade: 5,
    overallText:
      "I am proud of my achievements and look forward to leading more projects in the future.",
    freeWord:
      "It was a rewarding experience, and I am eager to contribute to upcoming challenges.",
  },
]

export const hardcodedPeerAssessments: CreatePeerAssessmentSeed[] = [
  {
    id: "peer_assessment",
    assessorId: uuid(),
    assessedId: uuid(),
    courseId: hardcodedCourse[3].id,
    projectId: hardcodedProjects[0].id,
    activeGrade: 2,
    attendanceGrade: 5,
    performanceGrade: 5,
    technicalGrade: 3,
    softSkillsGrade: 1,
    describeGrade: 4,
    positiveText:
      "This peer is highly motivated and contributes effectively to the team.",
    negativeText: "Bad text",
    workAgainGrade: 0,
    freeWord: "",
  },
  {
    id: "peer_assessment",
    assessorId: uuid(),
    assessedId: uuid(),
    courseId: hardcodedCourse[1].id,
    projectId: hardcodedProjects[1].id,
    activeGrade: 2,
    attendanceGrade: 1,
    performanceGrade: 4,
    technicalGrade: 3,
    softSkillsGrade: 2,
    describeGrade: 0,
    positiveText: "This peer shows great leadership potential.",
    negativeText: "Bad text",
    workAgainGrade: 3,
    freeWord: "A pleasure to work with.",
  },
]

export const hardcodedEvents: CreateEventSeed[] = [
  {
    id: "bread_games",
    title: "Annual Bread and Games Event",
    description: "Join us for a day of fun and games!",
    type: EventType.BREAD_AND_GAMES,
    location: "City Park",
    startDate: new Date("2024-07-01"),
    endDate: new Date("2024-07-01"),
  },
  {
    id: "tech_club",
    title: "Tech Club Hackathon",
    description: "A weekend of coding and innovation.",
    type: EventType.TECH_CLUB,
    location: "Tech Hub",
    startDate: new Date("2024-08-15"),
    endDate: new Date("2024-08-17"),
  },
  {
    id: "guest_lecture",
    title: "Guest Lecture: Modern Technologies",
    description: "Learn about the latest advancements in technology.",
    type: EventType.GUEST_LECTURE,
    location: "University Auditorium",
    startDate: new Date("2024-09-10"),
    endDate: new Date("2024-09-10"),
  },
  {
    id: "workshop",
    title: "Workshop: Introduction to Web Development",
    description: "Hands-on learning experience on building websites.",
    type: EventType.WORKSHOP,
    location: "Co-working Space",
    startDate: new Date("2024-10-05"),
    endDate: new Date("2024-10-06"),
  },
]

export const hardcodedNotifications: CreateNotificationSeed[] = [
  {
    id: uuid(),
    title: "Notification false",
    content: "This is the content.",
    isRead: false,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: uuid(),
    title: "Notification true",
    content: "This is the content.",
    userId: uuid(),
    isRead: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
]
