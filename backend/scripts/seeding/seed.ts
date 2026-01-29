import { faker } from "@faker-js/faker"
import type { $Enums } from "@prisma/client"
import bcrypt from "bcrypt"
import { client } from "../../src/db/prisma"
import {
  type CreateProjectSeed,
  generateFakeOpenPositions,
  hardCodedEventType,
  hardCodedRandomizedProjects,
  hardCodedSuperAdmin,
  hardcodedCompetenceTracks,
  hardcodedCourse,
  hardcodedEvents,
  hardcodedFakeUsers,
  hardcodedNotifications,
  hardcodedProjectMembers,
  hardcodedProjects,
  hardcodedRoles,
  hardcodedSampleUsers,
  hardcodedSkills,
  hardcodedStudyTracks,
} from "./data"
import { generateReservables } from "./varausapp-data"

const main = async () => {
  // Create languages
  await createLanguages()

  // Create default study tracks
  await createStudyTracks()

  // Create competence tracks
  await createCompetenceTracks()

  // Create event types
  await createEventTypes()

  //Create events
  await createEvents()

  // Create accounts
  await createAccounts()

  // Assign student profiles for users
  await assignStudentProfilesForUsers()

  // Graduate some students that started 3.5 or 4 years ago
  await graduateStudents()

  // Create notifications
  await createNotifications()

  // Create super admin account
  await createSuperAdmin()

  // Create courses
  await createCourses()

  // Assign users to courses
  await assignUsersToCourses()

  // Create notes for users
  await createNotesForUsers()

  // Create skills
  await createSkills()

  // Create roles
  await createRoles()

  // Add skills and roles for users
  await addSkillsAndRolesForUsers()

  // Create Project
  await createProject()

  // Create Project
  await phase()

  // Create open positions
  await createOpenPositions()

  // Assign users for projects
  await assignUsersToProjects()

  // Create skills for open positions
  await createSkillsForOpenPositions()

  // Create applications
  await createApplicationsForProjects()

  // Create project notes
  await createProjectNotes()

  // Create varausApp data
  await createVarausappData()
}
// Create languages
export const createLanguages = async () => {
  await client.language.createMany({
    data: [
      { lang: "FIN", name: "Finnish" },
      { lang: "ENG", name: "English" },
      { lang: "SWE", name: "Swedish" },
    ],
  })
  console.log("Created languages")
}

// Create default study tracks
const createStudyTracks = async () => {
  // Map the hardcoded data to not include hardcoded ID
  const studyTracks = hardcodedStudyTracks.map((t) => ({
    fullName: t.fullName,
    shortName: t.shortName,
  }))

  await client.studyTrack.createMany({
    data: studyTracks,
  })

  console.log("Created Study Tracks")
}

// Create competence tracks
const createCompetenceTracks = async () => {
  // Map the hardcoded data to not include hardcoded ID
  const competenceTracks = hardcodedCompetenceTracks.map((t) => ({
    fullName: t.fullName,
    shortName: t.shortName,
  }))

  await client.competenceTrack.createMany({
    data: competenceTracks,
  })

  console.log("Created Competence Tracks")
}

// Create event types
const createEventTypes = async () => {
  await client.eventType.createMany({
    data: hardCodedEventType,
  })
  console.log("Created event Types")
}

// Create events
const createEvents = async () => {
  for (const t of hardcodedEvents) {
    // Create a randomizer for events.
    const randomizer = Math.floor(Math.random() * 100)
    let randomStartTime = Math.floor(Math.random() * 24)
    let startDate = new Date()
    let endDate = new Date()
    // if randomizer is less or equal to 50, the event is past event
    if (randomizer <= 50) {
      startDate = faker.date.recent({ days: 10 })
      if (randomStartTime < 17) {
        randomStartTime = 17
      }
      startDate.setHours(randomStartTime)
      endDate = new Date(startDate)
      endDate.setHours(randomStartTime + 4)
    }
    // Otherwise it is an upcoming event
    else {
      if (randomStartTime < 17) {
        randomStartTime = 17
      }
      startDate = faker.date.soon({ days: 20 })
      startDate.setHours(randomStartTime)
      endDate = new Date(startDate)
      endDate.setHours(randomStartTime + 4)
    }

    await client.event.create({
      data: {
        ...t,
        startDate,
        endDate,
      },
    })
  }

  console.log("Created events")
}

//Create Production Accounts
const createAccounts = async () => {
  // Create all the accounts from the hardCodedAccounts list
  hardcodedSampleUsers.push(...hardcodedFakeUsers)
  await Promise.all(
    hardcodedSampleUsers.map(async (t) => {
      const alreadyCreatedUser = await client.user.findFirst({
        where: {
          account: {
            username: t.account.username,
          },
        },
      })
      if (!alreadyCreatedUser) {
        let isAvailable = true
        const randomizer = Math.floor(Math.random() * 100)
        if (randomizer >= 50) {
          isAvailable = false
        }
        t.account.password = bcrypt.hashSync("password", 10)
        // Exclude accounts data from the rest of the user data
        const { account, ...data } = t
        await client.user.create({
          data: {
            ...data,
            isAvailable,
            account: {
              create: {
                ...account,
              },
            },
          },
          select: {
            account: {
              select: {
                username: true,
              },
            },
          },
        })
      }
    })
  )
  console.log("Created Accounts")
}

// Assign student profiles for users
const assignStudentProfilesForUsers = async () => {
  // Get all users, excluding teachers and super admin
  const users = await client.user.findMany({
    where: {
      account: {
        AND: [
          {
            privilege: {
              not: "SUPERADMIN",
            },
          },
          {
            privilege: {
              not: "TEACHER",
            },
          },
        ],
      },
    },
  })

  const studyTracks = await client.studyTrack.findMany({ select: { id: true } })
  const competenceTracks = await client.competenceTrack.findMany({
    select: { id: true },
  })
  // Assign all students with student profile
  for (const user of users) {
    // Create a randomizer for study track
    const randomizerForStudyTrack = Math.floor(
      Math.random() * studyTracks.length
    )
    // Create a randomizer for competence track
    const randomizerForCompetenceTrack = Math.floor(
      Math.random() * competenceTracks.length
    )

    // Create random enrollment year. Minimum year is 2020
    const enrollmentYear = Number(faker.number.bigInt({ min: 2020, max: 2025 }))
    const studentId = String(faker.number.bigInt({ min: 20000, max: 30000 }))
    await client.studentProfile.create({
      data: {
        id: user.id,
        enrollmentYear,
        studentId,
        studyTrackId: studyTracks[randomizerForStudyTrack].id,
        competenceTrackId: competenceTracks[randomizerForCompetenceTrack].id,
      },
    })
  }
  console.log("Created student profiles")
}

// Create notes for students
const createNotesForUsers = async () => {
  const teacher = await client.user.findFirstOrThrow({
    where: {
      account: {
        privilege: "TEACHER",
      },
    },
  })
  const students = await client.user.findMany({
    where: { account: { privilege: "STUDENT" } },
  })

  for (const student of students) {
    // This randomizer is used to get the amount of notes per user
    const randomizer = Math.floor(Math.random() * 4)
    for (let i = 0; i <= randomizer; i++) {
      await client.note.create({
        data: {
          userTarget: student.id,
          userWriter: teacher.id,
          note: faker.lorem.sentence(2),
        },
      })
    }
  }
  console.log("Created notes for students")
}

// Add skills and roles for users
const addSkillsAndRolesForUsers = async () => {
  const users = await client.user.findMany({
    where: {
      AND: [
        {
          account: {
            privilege: { not: "TEACHER" },
          },
        },
        {
          account: {
            privilege: { not: "SUPERADMIN" },
          },
        },
      ],
    },
    select: { id: true },
  })
  // Get all IDs for skills and roles
  const roles = await client.role.findMany({ select: { id: true } })
  const skills = await client.skill.findMany({ select: { id: true } })

  for (const user of users) {
    // Get a random amount of roles and to be assigned role the user
    const amountOfRoles = Math.floor(Math.random() * roles.length)
    const amountOfSkills = Math.floor(Math.random() * skills.length)

    for (let i = 0; i < amountOfRoles; i++) {
      // Get a random role id for user
      const randomizerRoles = Math.floor(Math.random() * roles.length)
      let isInterestedValue: boolean
      // Check if user is already assigned the role
      const alreadyAssignedRole = await client.rolesOnUser.findFirst({
        where: { userId: user.id, roleId: roles[randomizerRoles].id },
      })
      if (!alreadyAssignedRole) {
        // Get an randomizer for isInterested value
        const randomizer = Math.floor(Math.random() * 100)
        // If randomizer is less or equal 50, assign isInterested as true
        if (randomizer <= 50) {
          isInterestedValue = true
        } else {
          isInterestedValue = false
        }
        await client.rolesOnUser.create({
          data: {
            userId: user.id,
            roleId: roles[randomizerRoles].id,
            isInterested: isInterestedValue,
          },
        })
      }
    }

    for (let i = 0; i < amountOfSkills; i++) {
      // Get random skill index
      const randomizerSkills = Math.floor(Math.random() * skills.length)
      let isInterestedValue: boolean
      // Check if the skill is already assigned for the student
      const alreadyAssignedSkill = await client.skillsOnUser.findFirst({
        where: { userId: user.id, skillId: skills[randomizerSkills].id },
      })
      if (!alreadyAssignedSkill) {
        // Get an randomizer for wantToLearn Value
        const randomizer = Math.floor(Math.random() * 100)
        // If randomizer is less or equal 50, assign the wantToLearn true
        if (randomizer <= 50) {
          isInterestedValue = true
        } else {
          isInterestedValue = false
        }
        await client.skillsOnUser.create({
          data: {
            userId: user.id,
            skillId: skills[randomizerSkills].id,
            wantToLearn: isInterestedValue,
          },
        })
      }
    }
  }
  console.log("assigned roles and skills for users")
}

// Graduate some students that started 3.5 or 4 years ago
const graduateStudents = async () => {
  const studentProfiles = await client.studentProfile.findMany({})
  const currentYear = Number(new Date().getFullYear())

  for (const student of studentProfiles) {
    // Check if the student has been in school for the duration of their studies
    if (student.enrollmentYear + 3 <= currentYear) {
      // get Random graduation date between enrollment year +3 and this current date
      const graduationDate = faker.date.between({
        from: student.enrollmentYear + 3,
        to: new Date(),
      })
      const randomizer = Math.floor(Math.random() * 100)
      // If randomizer is less or equal 55, mark them as graduated
      if (randomizer <= 55) {
        await client.studentProfile.update({
          where: student,
          data: {
            graduationDate,
            user: {
              update: {
                isAvailable: false,
              },
            },
          },
        })
      }
    }
  }
  console.log("Graduated some students")
}

// Create super admin
const createSuperAdmin = async () => {
  const { account } = hardCodedSuperAdmin
  account.password = bcrypt.hashSync("password", 10)
  await client.sudo.create({
    data: {
      account: {
        create: {
          ...account,
        },
      },
    },
  })

  console.log("Created super admin account")
}

// Assign users to courses
const assignUsersToCourses = async () => {
  const users = await client.user.findMany({
    where: {
      account: {
        AND: [
          {
            privilege: {
              not: "SUPERADMIN",
            },
          },
          {
            privilege: {
              not: "TEACHER",
            },
          },
        ],
      },
    },
  })

  for (let i = 0; i < 3; i++) {
    // Go through all student 3 times and assign them to random courses
    await Promise.all(
      users.map(async (t) => {
        // Get randomizer for course index. The index assigns on what course will be set for students
        const randomizer = Math.floor(Math.random() * hardcodedCourse.length)

        // Check if the student is already on the randomized course
        const alreadyOnCourse = await client.coursesOnStudent.findFirst({
          where: {
            courseId: hardcodedCourse[randomizer].id,
            studentId: t.id,
          },
        })
        // If not, assign them on the course
        if (!alreadyOnCourse) {
          await client.coursesOnStudent.create({
            data: {
              courseId: hardcodedCourse[randomizer].id,
              studentId: t.id,
            },
          })
        }
      })
    )
  }
}

// Create notifications
const createNotifications = async () => {
  const users = await client.user.findMany({})

  for (const user of users) {
    const randomizer = Math.floor(Math.random() * 100)
    if (randomizer <= 50) {
      await client.notification.create({
        data: { ...hardcodedNotifications[0], userId: user.id },
      })
    } else {
      await client.notification.create({
        data: { ...hardcodedNotifications[1], userId: user.id },
      })
    }
  }
  console.log("Created notifications")
}

// Create courses
const createCourses = async () => {
  const date = new Date()
  date.setFullYear(date.getFullYear())
  date.setMonth(date.getMonth() - 4)

  const courseData = hardcodedCourse.map((t) => {
    const startDate = faker.date.between({
      from: date,
      to: "30-12-2025",
    })
    const endDate = faker.date.soon({ refDate: startDate, days: 200 })
    return {
      ...t,
      startDate,
      endDate,
    }
  })

  await client.course.createMany({ data: courseData })
  console.log("Created courses")
}

// Create roles
const createRoles = async () => {
  for (const role of hardcodedRoles) {
    await client.role.create({
      data: role,
    })
  }

  console.log("Created Roles")
}

// Create skills
const createSkills = async () => {
  await client.skill.createMany({ data: hardcodedSkills })

  console.log("Created skills")
}

// Create Project
const createProject = async () => {
  const projects: Omit<CreateProjectSeed, "projectPhases">[] = []
  projects.push(...hardCodedRandomizedProjects, ...hardcodedProjects)

  for (const project of projects) {
    const previouslyCreatedProject = await client.project.findFirst({
      where: {
        name: project.name,
      },
    })
    if (!previouslyCreatedProject) {
      // Separate languages from the project data.
      const { languages, ...data } = project
      await client.project.create({
        data: {
          ...data,
          languages: {
            // Create new languages_on_project values for each assigned language
            create: languages.map((language) => ({ lang: language.lang })),
          },
        },
      })
    }
  }

  console.log("Created project")
}

//phase

const phase = async () => {
  await client.projectPhases.create({
    data: {
      phase: "Spring-2025",
      isActive: true,
      startDate: new Date(),
      endDate: new Date("2025-06-01"),
    },
  })

  console.log("Project phase created:")
}

// Create open Positions
const createOpenPositions = async () => {
  const projects = await client.project.findMany({ select: { id: true } })
  const roles = await client.role.findMany({ where: { id: { not: "CEO" } } })
  const skills = await client.skill.findMany()

  const openPositions = generateFakeOpenPositions(projects, roles)

  await client.openPositionsOnProject.createMany({
    data: openPositions,
    skipDuplicates: true,
  })

  const skillsOnPositions: {
    openPositionsOnProjectId: string
    skillId: string
  }[] = []
  const skillsOnProjectsSet = new Set<string>()

  for (const position of openPositions) {
    const amountOfSkills = Math.floor(Math.random() * 3) + 1
    const selectedSkills = faker.helpers
      .shuffle(skills)
      .slice(0, amountOfSkills)

    for (const skill of selectedSkills) {
      skillsOnPositions.push({
        openPositionsOnProjectId: position.id,
        skillId: skill.id,
      })

      skillsOnProjectsSet.add(`${position.projectId}::${skill.id}`)
    }
  }

  await client.skillsOnOpenPositions.createMany({
    data: skillsOnPositions,
    skipDuplicates: true,
  })

  const skillsOnProjects = Array.from(skillsOnProjectsSet).map((key) => {
    const [projectId, skillId] = key.split("::")
    return { projectId, skillId }
  })

  await client.skillOnProject.createMany({
    data: skillsOnProjects,
    skipDuplicates: true,
  })

  console.log("Created Skills on open positions")
}

// Create roles for open positions
const createSkillsForOpenPositions = async () => {
  const openPositions = await client.openPositionsOnProject.findMany({})
  const roles = await client.role.findMany()
  const skills = await client.skill.findMany()
  for (const openPosition of openPositions) {
    const amountOfSkills = Math.floor(Math.random() * skills.length)
    for (let i = 0; i <= amountOfSkills; i++) {
      const randomSkill = Math.floor(Math.random() * skills.length)
      const alreadyAssignedSkill = await client.skillsOnOpenPositions.findFirst(
        {
          where: {
            openPositionsOnProjectId: openPosition.id,
            skillId: skills[randomSkill].id,
          },
        }
      )
      if (!alreadyAssignedSkill) {
        await client.skillsOnOpenPositions.createMany({
          data: {
            openPositionsOnProjectId: openPosition.id,
            skillId: skills[randomSkill].id,
          },
        })
      }
    }
  }
  console.log("Created Skills on open positions")
}

// Assign users to projects
const assignUsersToProjects = async () => {
  const mandatoryProjectMembers = hardcodedProjectMembers
  const openPositions = await client.openPositionsOnProject.findMany({
    include: {
      project: {
        select: {
          startDate: true,
          status: true,
          endDate: true,
        },
      },
    },
  })

  // Go through all the open positions on projects
  for (const position of openPositions) {
    let leftAt: Date | null = new Date()
    let usedRole = 0
    const availableUsers = await client.user.findMany({
      where: {
        account: {
          AND: [
            {
              privilege: {
                not: "SUPERADMIN",
              },
            },
            {
              privilege: {
                not: "TEACHER",
              },
            },
            {
              id: { not: "manager" },
            },
            { id: { not: "student" } },
          ],
        },
        studentProfile: {
          graduationDate: null,
        },
      },
    })

    const projectPhase = await client.projectPhases.findFirstOrThrow({
      where: {
        isActive: true,
      },
      select: { phase: true },
    })

    if (position.project.status === "COMPLETED") {
      leftAt = position.project.endDate
    } else {
      leftAt = null
    }

    // Go through each position for the amount of times as there is open positions
    for (let i = 0; i <= position.count; i++) {
      // If the role is manager, assign scrum master user as the manager and break the loop
      if (position.roleId === "manager") {
        await client.projectMemberPosition.create({
          data: {
            projectId: position.projectId,
            userId: mandatoryProjectMembers[0].userId,
            phase: projectPhase.phase,
            joinedAt: faker.date.between({
              from: position.project.startDate,
              to: Date.now(),
            }),
            leftAt,
            projectMemberRoles: {
              create: { roleId: position.roleId },
            },
          },
        })
        break
      }

      // Get randomizer for what user will be assigned to the project.
      const memberRandomizer = Math.floor(Math.random() * 100 + usedRole)

      // If the randomizer is less than 50, assign the main student account for the position
      if (memberRandomizer <= 50) {
        const countOftestStudentProjects =
          await client.projectMemberPosition.count({
            where: { userId: mandatoryProjectMembers[1].userId },
          })
        if (countOftestStudentProjects <= 4) {
          const alreadyInProject = await client.projectMemberPosition.findFirst(
            {
              where: {
                userId: mandatoryProjectMembers[1].userId,
                phase: projectPhase.phase,
              },
            }
          )
          if (!alreadyInProject) {
            await client.projectMemberPosition.create({
              data: {
                projectId: position.projectId,
                userId: mandatoryProjectMembers[1].userId,
                phase: projectPhase.phase,
                projectMemberRoles: { create: { roleId: position.roleId } },
                joinedAt: faker.date.between({
                  from: position.project.startDate,
                  to: Date.now(),
                }),
                leftAt,
              },
            })
          }
          // Increase the minimum value in a way that it can never be less than 50 again
          usedRole = 51
        }
      }
      // If the randomizer is between 50 and 75, assign random user with the position
      if (memberRandomizer > 50 && memberRandomizer <= 75) {
        const randomUserIndex = Math.floor(
          Math.random() * availableUsers.length
        )

        await client.projectMemberPosition.create({
          data: {
            projectId: position.projectId,
            userId: availableUsers[randomUserIndex].id,
            projectMemberRoles: { create: { roleId: position.roleId } },
            phase: projectPhase.phase,
            joinedAt: faker.date.between({
              from: position.project.startDate,
              to: Date.now(),
            }),
            leftAt,
          },
        })
        // Remove the assigned user from the total list of users to prevent duplicate values
        availableUsers.splice(randomUserIndex, 1)
      }
    }
  }
  console.log("Assigned users for projects")
}
// Create applications for projects
const createApplicationsForProjects = async () => {
  // Get all users from courses and open positions on projects
  const usersOnCourses = await client.coursesOnStudent.findMany({})
  const openPositionsOnProject = await client.openPositionsOnProject.findMany(
    {}
  )
  const applicationStatuses: $Enums.ApplicationStatus[] = ["REJECTED", "OPEN"]

  await Promise.all(
    // Go through all the user on a course 3 times
    usersOnCourses.map(async (t) => {
      for (let i = 0; i <= 2; i++) {
        // Get randomizers for project, and application status
        const randomizedProject = Math.floor(
          Math.random() * openPositionsOnProject.length
        )
        const randomizedStatus = Math.floor(
          Math.random() * applicationStatuses.length
        )

        let status = applicationStatuses[randomizedStatus]
        // If user is already in the project, assign status ACCEPTED
        const alreadyInProject = await client.projectMemberPosition.findFirst({
          where: {
            userId: t.studentId,
            projectPhase: {
              phase: "Spring-2025",
            },
          },
        })
        if (alreadyInProject) {
          status = "ACCEPTED"
        }

        // Check if the student has applied for the same project with that priority
        const alreadyApplied = await client.applicationsOnProject.findFirst({
          where: {
            courseId: t.courseId,
            applicantId: t.studentId,
            priority: i,
          },
        })

        // if not, create project application
        if (!alreadyApplied) {
          await client.applicationsOnProject.create({
            data: {
              courseId: t.courseId,
              // Priority is the cycle index of the for loop
              priority: i,
              body: faker.lorem.sentence(2),
              // Status is random status from them the default statuses
              status,
              applicantId: t.studentId,
              // Project and role is from random openPositionsOnProjects value
              projectId: openPositionsOnProject[randomizedProject].projectId,
              roleId: openPositionsOnProject[randomizedProject].roleId,
            },
          })
        }
      }
    })
  )
  console.log("Created open applications")
}

//Create project notes
const createProjectNotes = async () => {
  const projects = await client.project.findMany({
    select: { id: true, startDate: true },
  })

  for (const project of projects) {
    // Create a randomizer that decides on how many notes there will be for the project between 0 and 3
    const randomizer = Math.floor(Math.random() * 4)
    for (let i = 0; i <= randomizer; i++) {
      await client.projectNotes.create({
        data: {
          note: faker.lorem.sentences(2),
          projectId: project.id,
          // Created at value is randomized between the project startDate and current date
          createdAt: faker.date.between({
            from: project.startDate,
            to: Date.now(),
          }),
        },
      })
    }
  }
  console.log("Created project notes")
}

const createVarausappData = async () => {
  // Call a function that creates the required varausApp related information
  await client.reservable.createMany({
    data: generateReservables(),
  })

  console.log("Created VarausApp reservables")
}

if (require.main === module) {
  main()
    .catch((e) => {
      console.error(e)
      process.exit(1)
    })
    .finally(async () => {
      await client.$disconnect()
    })
}
