import bcrypt from "bcrypt"
import { client } from "../../src/db/prisma"
import {
  hardCodedSuperAdmin,
  hardcodedCompetenceTracks,
  hardcodedSampleUsers,
  hardcodedStudyTracks,
} from "./data"
import { createLanguages } from "./seed"
const main = async () => {
  await createLanguages()

  await createAccounts()

  await createSuperAdmin()

  await createCompetenceTracks()

  await createStudyTracks()
}

// TODO: understand why staff members dont have any mapped members

//Create Production Accounts
const createAccounts = async () => {
  // Create all the accounts from the hardCodedAccounts list
  hardcodedSampleUsers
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
