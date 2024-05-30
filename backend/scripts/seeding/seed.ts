import { da } from "@faker-js/faker"
import client from "../../src/db/prisma"
import {
  generateFakeStudents,
  hardcodedCompetenceTracks,
  hardcodedProjects,
  hardcodedRoles,
  hardcodedSampleUsers,
  hardcodedSkills,
  hardcodedStudyTracks,
  hardcodedCourse,
} from "./data"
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
        `Created comptetence track with name "${competenceTrack.name}"`
      )
    } catch (err) {
      console.error(
        `Failed to create comptetence track with name "${competenceTrack.name}"`
      )
    }
  }

  for (const skill of hardcodedSkills) {
    try {
      await client.skill.create({
        data: skill,
      })
      console.log(`Created skill with name "${skill.name}"`)
    } catch (err) {
      console.error(`Failed to create skill with name "${skill.name}"`)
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

  for (const project of [...hardcodedProjects]) {
    const { languages, ...data } = project
    try {
      await client.project.create({
        data: {
          ...data,
          languages: {
            createMany: {
              data: languages,
            },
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
}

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
