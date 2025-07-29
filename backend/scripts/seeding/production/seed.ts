import bcrypt from "bcrypt"
import { client } from "../../../src/db/prisma"
import { emailUtils } from "../../../src/utils/email.ts"
import {
  hardcodedCompetenceTracks,
  hardcodedRoles,
  hardcodedSkills,
  hardcodedStudyTracks,
} from "../data"
import { generateReservables } from "../varausapp-data.ts"
import {
  hardcodedAccounts,
  hardCodedCourses,
  hardCodedProject,
  hardCodedSuperAdmin,
  superAdminDeliveryAddress,
} from "./data"

async function main() {
  // Create default study tracks
  await createStudyTracks()

  // Create competence tracks
  await createCompetenceTracks()

  // Create accounts
  await createAccounts()

  // Create super admin account
  await createSuperAdmin()

  // Create courses
  await createCourses()

  // Create skills
  await createSkills()

  // Create roles
  await createRoles()

  // Create Project
  await createProject()

  // Create languages
  await createLanguages()

  // Create varausApp
  await createVarausappData()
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
    skipDuplicates: true,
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

//Create Production Accounts
const createAccounts = async () => {
  // Create all the accounts from the hardCodedAccounts list
  await Promise.all(
    hardcodedAccounts.map(async (t) => {
      const password = t.account.password
      t.account.password = bcrypt.hashSync(t.account.password, 10)
      // Exclude accounts data from the rest of the user data
      const { account, ...data } = t
      await client.user.create({
        data: {
          ...data,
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
      // Send created user information for the account owners
      await emailUtils.sendMail({
        email: account.username,
        subject: "Your newly created Project Gate 2.0 account",
        text:
          "Welcome to Project Gate: Here is your created account credentials\n " +
          `username: ${account.username}\r\n ` +
          `password: ${password}\r\n` +
          "Good Luck, Have Fun!",
      })
    })
  )
  console.log("Created Accounts")
}

// Create super admin
const createSuperAdmin = async () => {
  const { account } = hardCodedSuperAdmin
  const password = account.password
  account.password = bcrypt.hashSync(account.password, 10)
  await client.sudo.create({
    data: {
      account: {
        create: {
          ...account,
        },
      },
    },
  })
  // Send super admin account credentials to the assigned person.
  // This value will be assigned in the data.ts file as superAdminDeliveryAddress
  await emailUtils.sendMail({
    email: superAdminDeliveryAddress.email,
    subject: "Your newly created Project Gate 2.0 account",
    text:
      "Welcome to Project Gate Here is your created account credentials \n" +
      `username: ${account.username} \n` +
      `password: ${password}\n` +
      "Good Luck, Have Fun!",
  })

  console.log("Created super admin account")
}

// Create courses
const createCourses = async () => {
  await client.course.createMany({ data: hardCodedCourses })
  console.log("Created courses")
}

// Create roles
const createRoles = async () => {
  await client.role.createMany({
    data: hardcodedRoles,
  })

  console.log("Created Roles")
}

// Create skills
const createSkills = async () => {
  const skills = hardcodedSkills.map((t) => ({
    name: t.name,
    type: t.type,
  }))

  await client.skill.createMany({ data: skills })

  console.log("Created skills")
}

// Create Project
const createProject = async () => {
  await client.project.create({
    data: {
      ...hardCodedProject,
      projectPhases: {
        create: {
          startDate: new Date(),
        },
      },
    },
  })

  console.log("Created project")
}

const createVarausappData = async () => {
  // Call a function that creates the required varausApp related information
  await client.reservable.createMany({
    data: generateReservables(),
  })

  console.log("Created VarausApp reservables")
}

// Create languages
const createLanguages = async () => {
  await client.language.createMany({
    data: [
      { lang: "FIN", name: "Finnish" },
      { lang: "ENG", name: "English" },
      { lang: "SWE", name: "Swedish" },
    ],
  })
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await client.$disconnect()
  })
