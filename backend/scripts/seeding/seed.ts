import { languageMap } from "../../src/db/languages"
import client from "../../src/db/prisma"
import {
  generateFakeStudents,
  hardcodedCompetenceTracks,
  hardcodedCourse,
  hardcodedMemberRoles,
  hardcodedOpenPositions,
  hardcodedProjectPositions,
  hardcodedProjects,
  hardcodedRoles,
  hardcodedSampleUsers,
  hardcodedSkills,
  hardcodedStudyTracks,
  hardcodedProjectApplications,
  hardcodedUserRoles,
  hardcodedUserSkills,
  hardcodedPlayBookEntries,
  hardcodedProjectSkills,
  hardcodedProjectWeeks,
  hardcodedProjectWorks,
  hardcodedSelfAssessments,
  hardcodedPeerAssessments,
  hardcodedEvents,
  hardcodedNotifications,
} from "./data"
import { generateReservables } from "./varausapp-data"
import { ApplicationStatus } from "@prisma/client"

async function main() {
  //  Varausapp seed data   //

  try {
    await client.reservable.createMany({
      data: generateReservables(),
    })
    console.log(`Created reservables`)
  } catch (err) {
    console.log(err)
    console.error(`Failed to create reservables`)
  }

  //-----------------------//
  for (const key in languageMap) {
    try {
      await client.language.create({
        data: {
          lang: key,
          name: languageMap[key],
        },
      })
      console.log(`Created language with name "${languageMap[key]}"`)
    } catch (err) {
      console.error(`Failed to create language with name "${languageMap[key]}"`)
    }
  }

  for (const studyTrack of hardcodedStudyTracks) {
    try {
      await client.studyTrack.create({
        data: studyTrack,
      })
      console.log(`Created study track with name "${studyTrack.name}"`)
    } catch (err) {
      console.error(
        `Failed to create study track with name "${studyTrack.name}"`
      )
    }
  }

  for (const competenceTrack of hardcodedCompetenceTracks) {
    try {
      await client.competenceTrack.create({
        data: competenceTrack,
      })
      console.log(
        `Created competence track with name "${competenceTrack.name}"`
      )
    } catch (err) {
      console.error(
        `Failed to create competence track with name "${competenceTrack.name}"`
      )
    }
  }

  for (const role of hardcodedRoles) {
    try {
      await client.role.create({
        data: role,
      })
      console.log(`Created role with name "${role.name}"`)
    } catch (err) {
      console.error(`Failed to create role with name "${role.name}"`)
    }
  }

  for (const skill of hardcodedSkills) {
    try {
      await client.skill.create({
        data: {
          id: skill.id,
          name: skill.name,
          rolesOnSkills: {
            createMany: { data: skill.roles.map((roleId) => ({ roleId })) },
          },
        },
      })
      console.log(`Created skill with name "${skill.name}"`)
    } catch (err) {
      console.error(`Failed to create skill with name "${skill.name}"`)
    }
  }

  const fakeUsers = generateFakeStudents(40)
  for (const user of [...hardcodedSampleUsers, ...fakeUsers]) {
    const randomStudyTrack = randomItem(hardcodedStudyTracks)
    const randomCompetenceTrack = randomItem(hardcodedCompetenceTracks)

    try {
      await client.user.create({
        data: {
          ...user,
          studentProfile: {
            create: {
              competenceTrackId: randomCompetenceTrack.id,
              studyTrackId: randomStudyTrack.id,
              enrollmentYear: 2023,
            },
          },
        },
      })
      console.log(`Created user with email "${user.email}"`)
    } catch (err) {
      console.error(`Failed to create user with email "${user.email}"`)
    }
  }

  const user = [...hardcodedSampleUsers, ...fakeUsers]
  for (const project of [...hardcodedProjects]) {
    const { languages, projectPhases, ...data } = project
    try {
      await client.project.create({
        data: {
          ...data,
          projectPhases: {
            createMany: {
              data: projectPhases,
            },
          },
          languages: {
            create: languages.map((language) => ({ lang: language })),
          },
        },
      })
      console.log(`Created project with name "${project.name}"`)
    } catch (err) {
      console.log(err)
      console.error(`Failed to create project with name "${project.name}"`)
    }
  }

  for (const course of hardcodedCourse) {
    try {
      await client.course.create({
        data: course,
      })
      console.log(`Created course with name "${course.name}"`)
    } catch (err) {
      console.error(`Failed to create course with name "${course.name}"`)
    }
  }
  for (let i = 0; i < user.length; i++) {
    const course = hardcodedCourse[i % 5]
    try {
      await client.coursesOnStudent.create({
        data: {
          courseId: course.id,
          studentId: user[i].id,
        },
      })
      console.log(`Created "${user[i].email}" on "${course.id}"`)
    } catch (err) {
      console.log(err)
      console.log(`Failed to create student on "${course.id}"`)
    }
  }

  for (const openPosition of [...hardcodedOpenPositions]) {
    try {
      await client.openPositionsOnProject.create({
        data: openPosition,
      })
      console.log(`Created open positions on "${openPosition.projectId}"`)
    } catch (err) {
      console.log(err)
      console.error(
        `Failed to create open positions on "${openPosition.projectId}"`
      )
    }
  }

  for (const memberPosition of [...hardcodedProjectPositions]) {
    const randomMember = randomItem(user)
    try {
      await client.projectMemberPosition.create({
        data: {
          ...memberPosition,
          userId: randomMember.id,
        },
      })
      console.log(`Created position on project for "${randomMember.email}"`)
    } catch (err) {
      console.log(err)
      console.error(
        `Failed to create position on project for "${randomMember.email}"`
      )
    }
  }

  for (const memberRole of [...hardcodedMemberRoles]) {
    try {
      await client.rolesOnProjectMembers.create({
        data: memberRole,
      })
      console.log("Created role on project")
    } catch (err) {
      console.log(err)
      console.error(`Failed to create role on project`)
    }
  }
  const statusTypes = [
    ApplicationStatus.OPEN,
    ApplicationStatus.ACCEPTED,
    ApplicationStatus.REJECTED,
  ]
  for (let i = 0; i < 12; i++) {
    const randomUser = user[i]
    const project = hardcodedProjects[i % 3]
    const role = hardcodedRoles[i % 4]
    const application = hardcodedProjectApplications[i % 3]
    const applicationId = "Application" + i
    const status = randomItem(statusTypes)

    try {
      await client.applicationsOnProject.create({
        data: {
          ...application,
          id: applicationId,
          status: status,
          applicantId: randomUser.id,
          projectId: project.id,
          roleId: role.id,
        },
      })
      console.log(`Created application on "${project.id}"`)
    } catch (err) {
      console.log(err)
      console.log(`Failed to create application on "${project.id}"`)
    }
  }

  for (const userRole of [...hardcodedUserRoles]) {
    const randomUser = randomItem(user)
    try {
      await client.rolesOnUser.create({
        data: {
          userId: randomUser.id,
          roleId: userRole.roleId,
          isInterested: userRole.isInterested,
        },
      })
      console.log(`Created user role with name "${userRole.userId}"`)
    } catch (err) {
      console.error(`Failed to create user role with name "${userRole.userId}"`)
    }
  }

  for (const userSkill of hardcodedUserSkills) {
    const randomUser = randomItem(user)
    try {
      const existingSkill = await client.skill.findUnique({
        where: { id: userSkill.skillId },
      })

      if (!existingSkill) {
        console.error(`Skill with id ${userSkill.skillId} does not exist.`)
        continue
      }

      await client.skillsOnUser.create({
        data: {
          userId: randomUser.id,
          skillId: userSkill.skillId,
          wantToLearn: userSkill.wantToLearn,
        },
      })
      console.log(
        `Created user skill with skillId "${userSkill.skillId}" for user "${randomUser.id}"`
      )
    } catch (err) {
      console.error(
        `Failed to create user skill with skillId "${userSkill.skillId}" for user "${randomUser.id}"`,
        err
      )
    }
  }
  for (const playbookEntry of [...hardcodedPlayBookEntries]) {
    const randomUser = randomItem(user)
    let length = 0
    if (playbookEntry.internshipLength !== 0) {
      length = randomItem([7, 14])
    }

    try {
      await client.playBookEntry.create({
        data: {
          ...playbookEntry,
          internshipLength: length,
          studentId: randomUser.id,
        },
      })
      console.log(`Created playbook entry on "${playbookEntry.courseId}"`)
    } catch (err) {
      console.log(err)
      console.log(
        `Failed to create playbook entry on "${playbookEntry.courseId}}"`
      )
    }
  }
  for (const projectSkills of [...hardcodedProjectSkills]) {
    try {
      await client.skillOnProject.create({
        data: projectSkills,
      })
      console.log(
        `Created "${projectSkills.skillId}" on ${projectSkills.projectId}`
      )
    } catch (err) {
      console.log(err)
      console.log(
        `Failed to create "${projectSkills.skillId}" on "${projectSkills.projectId}"`
      )
    }
  }
  for (let i = 0; i < 15; i++) {
    const randomUser = user[i % 5]
    const project = hardcodedProjects[i % 4]
    const course = hardcodedCourse[i % 5]
    const entryNumberId = "Entry" + i
    const projectWeek = hardcodedProjectWeeks[0]
    const randomAcceptStatus = randomItem([true, false])
    const randomStatus = randomItem([true, false])
    const randomWeekNr = randomItem([40, 50, 51, 43, 35, 2])

    const projectWork = hardcodedProjectWorks[0]
    const workId = "Work" + i
    const randomRole = randomItem(hardcodedRoles)

    try {
      await client.projectWeek.create({
        data: {
          ...projectWeek,
          weekId: entryNumberId,
          userId: randomUser.id,
          projectId: project.id,
          courseId: course.id,
          accepted: randomAcceptStatus,
          sent: randomStatus,
          week: randomWeekNr,
        },
      })
      console.log(`Created project week "${entryNumberId}"`)
    } catch (err) {
      console.log(err)
      console.log(`Failed to create project week "${entryNumberId}"`)
    }
    try {
      await client.projectWork.create({
        data: {
          ...projectWork,
          id: workId,
          projectId: project.id,
          userId: randomUser.id,
          courseId: course.id,
          weekId: entryNumberId,
          remoteWork: randomStatus,
          roleId: randomRole.id,
        },
      })
      console.log(`Created project work on "${entryNumberId}`)
    } catch (err) {
      console.log(err)
      console.log(`Failed to create project work on "${entryNumberId}"`)
    }
  }

  const selfAssessmentsWithValidUserIds = hardcodedSelfAssessments.map(
    (assessment) => {
      const randomUser = randomItem(fakeUsers)
      return { ...assessment, userId: randomUser.id }
    }
  )

  try {
    for (const assessment of selfAssessmentsWithValidUserIds) {
      const { userId, courseId, projectId, ...assessmentData } = assessment
      const user = await client.user.findUnique({ where: { id: userId } })
      const course = await client.course.findUnique({ where: { id: courseId } })
      const project = await client.project.findUnique({
        where: { id: projectId },
      })

      if (!user || !course || !project) {
        console.error(
          `One or more entities not found for assessment ${assessment.id}`
        )
        console.log(
          `User found: ${!!user}, Course found: ${!!course}, Project found: ${!!project}`
        )
        continue
      }

      const createdAssessment = await client.selfAssessment.create({
        data: {
          ...assessmentData,
          userId: user.id,
          courseId: course.id,
          projectId: project.id,
        },
      })

      console.log(`Created self assessment with id "${createdAssessment.id}"`)
    }
  } catch (error) {
    console.error("Error seeding self assessments:", error)
  }

  for (const assessment of [...hardcodedPeerAssessments]) {
    const assesserId = randomItem(user)
    const assessedId = randomItem(user)
    try {
      const createdPeerAssessment = await client.peerAssessment.create({
        data: {
          ...assessment,
          assesserId: assesserId.id,
          assessedId: assessedId.id,
        },
      })

      console.log(
        `Created peer assessment with id "${createdPeerAssessment.id}"`
      )
    } catch (error) {
      console.error("Error seeding peer assessments:", error)
    }
  }
}

  (async () => {
    for (const notification of hardcodedNotifications) {
      try {
        await client.notification.create({
          data: notification,
        });
        console.log(`Created notification with title "${notification.title}"`);
      } catch (err) {
        console.error(`Failed to create notification with title "${notification.title}":`, err);
      }
    }
  })();

  client.$connect()
  .then(async () => {
    for (const event of hardcodedEvents) {
      try {
        await client.event.create({
          data: event,
        });
        console.log(`Created event with title "${event.title}"`);
      } catch (err) {
        console.error(`Failed to create event with title "${event.title}":`, err);
      }
    }
  })
  .catch(err => {
    console.error('Error during seeding:', err);
  })

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await client.$disconnect()
  })

function randomItem<T>(items: T[]) {
  return items[Math.floor(Math.random() * items.length)]
}