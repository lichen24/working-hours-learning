import { ApplicationStatus, WorkType } from "@prisma/client"
import { languageMap } from "../../src/db/languages"
import { client } from "../../src/db/prisma"
import {
  hardCodedEventType,
  hardcodedCompetenceTracks,
  hardcodedCourse,
  hardcodedEvents,
  hardcodedFakeUsers,
  hardcodedManagementTeam,
  hardcodedNotifications,
  hardcodedOpenPositions,
  hardcodedPeerAssessments,
  hardcodedPlayBookEntries,
  hardcodedProjectApplications,
  hardcodedProjectPositions,
  hardcodedProjectSkills,
  hardcodedProjectWeeks,
  hardcodedProjectWorks,
  hardcodedProjects,
  hardcodedRoles,
  hardcodedSampleUsers,
  hardcodedSelfAssessments,
  hardcodedSkills,
  hardcodedStudyTracks,
  hardcodedUserRoles,
  hardcodedUserSkills,
} from "./data"
import { randomItem } from "./utils"
import { generateReservables } from "./varausapp-data"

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
      console.log(`Created study track with name "${studyTrack.fullName}"`)
    } catch (err) {
      console.error(
        `Failed to create study track with name "${studyTrack.fullName}"`
      )
    }
  }

  for (const competenceTrack of hardcodedCompetenceTracks) {
    try {
      await client.competenceTrack.create({
        data: competenceTrack,
      })
      console.log(
        `Created competence track with name "${competenceTrack.fullName}"`
      )
    } catch (err) {
      console.error(
        `Failed to create competence track with name "${competenceTrack.fullName}"`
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
          type: skill.type,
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

  for (const user of [...hardcodedSampleUsers, ...hardcodedFakeUsers]) {
    const randomStudyTrack = randomItem(hardcodedStudyTracks)
    const randomCompetenceTrack = randomItem(hardcodedCompetenceTracks)

    try {
      await client.user.create({
        data: {
          ...user,
          account: {
            create: user.account,
          },
          studentProfile: {
            create: {
              competenceTrackId: randomCompetenceTrack.id,
              studyTrackId: randomStudyTrack.id,
              enrollmentYear: 2023,
              studentId: user.account.id,
            },
          },
        },
      })
      console.log(`Created user with email "${user.account.username}"`)
    } catch (err) {
      console.error(
        `Failed to create user with email "${user.account.username}"`
      )
    }
  }

  for (const management of hardcodedManagementTeam) {
    try {
      await client.managementOnUser.create({
        data: management,
      })
      console.log(
        `Added user with email "${management.userId}" to management team (${management.title})`
      )
    } catch (err) {
      console.error(
        `Failed to add ${management.userId} to the management team (${management.title})`
      )
    }
  }

  const usersList = [...hardcodedSampleUsers, ...hardcodedFakeUsers]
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
  for (let i = 0; i < usersList.length; i++) {
    const course = hardcodedCourse[i % 7]
    try {
      await client.coursesOnStudent.create({
        data: {
          courseId: course.id,
          studentId: usersList[i].account.id,
        },
      })
      console.log(
        `Created "${usersList[i].account.username}" on "${course.id}"`
      )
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

  for (const memberPosition of hardcodedProjectPositions) {
      try {
        await client.projectMemberPosition.create({
          data: {
            ...memberPosition,
            roles: {
              createMany: {
                data: memberPosition.roles.map((roleId) => ({
                  roleId,
                  projectPhaseId: memberPosition.projectPhaseId,
                })),
              },
            },
          },
        })
        console.log(
          `Created member position "${memberPosition.userId}" on project for user "${memberPosition.userId}"`
        )
      } catch (err) {
        console.log(err)
        console.error(
          `Failed to create member position "${memberPosition.userId}" on project for user "${memberPosition.userId}"`
        )
      }
    }

  const statusTypes = [
    ApplicationStatus.OPEN,
    ApplicationStatus.ACCEPTED,
    ApplicationStatus.REJECTED,
  ]
  for (let i = 0; i < 12; i++) {
    const randomUser = usersList[i]
    const project = hardcodedProjects[i % 4]
    const role = hardcodedRoles[i % 4]
    const application = hardcodedProjectApplications[i % 3]
    const applicationId = "application_" + i
    const status = randomItem(statusTypes)

    try {
      await client.applicationsOnProject.create({
        data: {
          ...application,
          id: applicationId,
          status: status,
          applicantId: randomUser.account.id,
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

  for (let i = 0; i < 30; i++) {
    const userRole = hardcodedUserRoles[i % 4]
    const randomUser = usersList[i % 26]
    let randomInterest = randomItem([true, false])
    try {
      await client.rolesOnUser.create({
        data: {
          userId: randomUser.account.id,
          roleId: userRole.roleId,
          isInterested: randomInterest,
        },
      })
      console.log(`Created user role with name "${userRole.userId}"`)
    } catch (err) {
      console.log(err)
      console.error(`Failed to create user role with name "${userRole.userId}"`)
    }
  }

  for (let i = 0; i < 30; i++) {
    const userSkill = hardcodedUserSkills[i % 4]
    const randomUser = usersList[i % 26]
    let randomInterest = randomItem([true, false])

    try {
      await client.skillsOnUser.create({
        data: {
          userId: randomUser.account.id,
          skillId: userSkill.skillId,
          wantToLearn: randomInterest,
        },
      })
      console.log(
        `Created user skill with skillId "${userSkill.skillId}" for user "${randomUser.account.id}"`
      )
    } catch (err) {
      console.log(err)
      console.error(
        `Failed to create user skill with skillId "${userSkill.skillId}" for user "${randomUser.account.id}"`
      )
    }
  }

  for (let i = 0; i < 16; i++) {
    const playbookEntry = hardcodedPlayBookEntries[i % 7]
    const randomUser = usersList[i % 13]
    let length = 0
    if (playbookEntry.internshipLength !== 0) {
      length = randomItem([7, 14])
    }
    const playbookId = hardcodedPlayBookEntries[i % 7].id + `_${i}`

    try {
      await client.playBookEntry.create({
        data: {
          ...playbookEntry,
          id: playbookId,
          internshipLength: length,
          studentId: randomUser.account.id,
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
  const workTypes = [WorkType.ONSITE, WorkType.REMOTE]
  for (let i = 0; i < 15; i++) {
    const randomUser = usersList[i % 12]
    const project = hardcodedProjects[i % 4]
    const course = hardcodedCourse[i % 5]
    const entryNumberId = "entry_" + i
    const projectWeek = hardcodedProjectWeeks[0]
    let randomAcceptStatus = randomItem([true, false])
    let randomStatus = randomItem([true, false])
    const randomWeekNr = randomItem([40, 50, 51, 43, 35, 2])
    const randomWorkType = randomItem(workTypes)

    let comment = ""
    if (!randomAcceptStatus) {
      comment = "No you did not"
    }

    const projectWork = hardcodedProjectWorks[0]
    const workId = "work_" + i
    const randomRole = hardcodedRoles[i % 4]

    try {
      await client.projectWeek.create({
        data: {
          ...projectWeek,
          weekId: entryNumberId,
          userId: randomUser.account.id,
          projectId: project.id,
          courseId: course.id,
          accepted: randomAcceptStatus,
          adminsComment: comment,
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
          userId: randomUser.account.id,
          courseId: course.id,
          weekId: entryNumberId,
          workType: randomWorkType,
          adminsComment: comment,
          roleId: randomRole.id,
        },
      })
      console.log(`Created project work on "${entryNumberId}`)
    } catch (err) {
      console.log(err)
      console.log(`Failed to create project work on "${entryNumberId}"`)
    }
  }

  for (let i = 0; i < 15; i++) {
    const randomUser = usersList[i]
    const course = hardcodedCourse[i % 5]
    const project = hardcodedProjects[i % 4]
    const selfAssessment = hardcodedSelfAssessments[i % 2]
    const assessmentId = selfAssessment.id + i
    try {
      await client.selfAssessment.create({
        data: {
          ...selfAssessment,
          id: assessmentId,
          userId: randomUser.account.id,
          courseId: course.id,
          projectId: project.id,
          assesmentData: [],
        },
      })

      console.log(`Created self assessment with id "${selfAssessment.id}"`)
    } catch (err) {
      console.log(err)
      console.log(
        `Error seeding self assessments with id "${selfAssessment.id}"`
      )
    }
  }

  for (let i = 0; i < 15; i++) {
    const peerAssessment = hardcodedPeerAssessments[i % 2]
    const assessorId = usersList[i % 15]
    const assessedId = usersList[(i + 1) % 7]
    const assessmentId = `${peerAssessment.id}_` + i
    const courseId = hardcodedCourse[(i + 1) % 4].id
    const projectId = hardcodedProjects[i % 4].id
    try {
      await client.peerAssessment.create({
        data: {
          ...peerAssessment,
          assessorId: assessorId.account.id,
          assessedId: assessedId.account.id,
          id: assessmentId,
          courseId: courseId,
          projectId: projectId,
          assesmentData: [],
        },
      })

      console.log(`Created peer assessment with id "${peerAssessment.id}"`)
    } catch (error) {
      console.error(
        `Error seeding peer assessments with id "${peerAssessment.id}"`
      )
    }
  }

  for (let i = 0; i < 15; i++) {
    const notification = hardcodedNotifications[i % 2]
    const randomUser = usersList[i]
    const noteId = "notification_" + i

    try {
      await client.notification.create({
        data: {
          ...notification,
          title: noteId,
          id: noteId,
          userId: randomUser.account.id,
        },
      })
      console.log(`Created notification with title "${notification.title}"`)
    } catch (err) {
      console.log(err)
      console.error(
        `Failed to create notification with title "${notification.title}"`
      )
    }
  }

  for (const eventType of hardCodedEventType) {
    try {
      await client.eventType.create({
        data: eventType,
      })
    } catch (err) {
      console.log(err)
      console.error("Failed to create event type with title")
    }
  }

  for (const event of hardcodedEvents) {
    try {
      await client.event.create({
        data: {
          id: event.id,
          title: event.title,
          description: event.description,
          eventTypeId: event.eventType.id,
          location: event.location,
          startDate: event.startDate,
          endDate: event.endDate,
        },
      })

      console.log(`Created event with title "${event.title}"`)
    } catch (err) {
      console.log(err)
      console.error(`Failed to create event with title "${event.title}"`)
    }
  }
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await client.$disconnect()
  })
