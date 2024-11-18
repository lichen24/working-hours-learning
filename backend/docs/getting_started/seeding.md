# Seeding

## General

Seed script will populate the database with our own fake data to use for debugging. Seed helps keep the data constant for every developer, so when a bug or a problem is encountered it should be the same for everyone. For this project we use a custom seed script due to the nature of our data.

Files that handle seeding the database:

- The [data file](../scripts/seeding/data.ts) contains hardcoded data that is used to fill the database.
- The [seed file](../scripts/seeding/seed.ts) does the work of sending the data to the database.

Commands for seeding are `npm run seed:up` and `npm run seed:down`.

- `Seed:up` runs the script and fills the database with predetermined data
- `Seed:down` does the reverse, it empties the database from any existing data

## Data file

This needs to be created before moving on to the seed file. The data in this file is needed before you use it in the seed file.

### Data imports

---

- We use the `faker` library to fill some parts of tables with random data, such as `faker.lorem` and `faker.person`.

- Some data will need to have types imported from the database. This is done by adding the table name to the list of `"@prisma/client"`. TypeScript will let you know when it's needed by causing a certain error. To fix this error, create `export type Create_blank_Seed` at the top of the file. Change `_blank_` to fit the name of the table. _See existing examples_.

- `Bcrypt` is used to hash the password. Two important params for `hashSync` are the password to be hashed and the number of times it is hashed.

- `Uuid` is used to create unique IDs. This creates a long `string` of mixed letters and numbers. All but users will have their IDs hardcoded to make debugging easier.
  - In development not using `uuid` will cause the validators to break when Frontend tries to use them. So they should be removed from validators for the duration of development and added when the product goes into production.

### Data code

---

Before starting, get familiar with the `prisma` tables related to the tables you are trying to fill with data. The structure in the `data file` will follow the `prisma` table. The `key` should be named the same and `value` should be the same type as in the table.

As mentioned above, some data will need to use the typing from `prisma`. The import and use will look something like this:

```typescript
export type CreateUserSeed = User

export const hardcodedSampleUsers: CreateUserSeed[] = [
  {
    Your data goes here
    id: uuid(),
    etc.
  },
]
```

Most data can be coded like this:

```typescript
// Has to be exported and hardcoded is followed by the name of what is being hardcoded
export const hardcodedStudyTracks = [
  // id and name create the relations to the database
  { id: 'ptivis', name: 'PTIVIS' },
  { id: 'ptiets', name: 'PTIETS' },
  { id: 'tikos', name: 'TIKOS' },
  { id: 'pinfos', name: 'PINFOS' },
  { id: 'pinfok', name: 'PINFOK' },
]
```

This data structure is simple and there is no need to get the types with `prisma`. Below is a more complicated `data seed`.

```typescript
/*
Data structure from the database:
id: string(uuid())
priority: int
status: enum {ApplicationStatus}
body: string
appliedAt: DateTime
applicantId: string, related to userId
projectId: string, related to projectId
roleId: string, related to roleId
*/
// Follows the same naming convention
export const hardcodedProjectApplications: CreateProjectApplicationSeed[] = [
  {
    // id is an empty string as it is being created in the seed file
    id: '',
    priority: 1,
    // Due to status being enum in the database, this is how we access it. Values are OPEN, ACCEPTED and REJECTED
    status: ApplicationStatus.OPEN,
    // body is filled with two lorem ipsum sentences
    body: faker.lorem.sentences(2),
    // appliedAt date is set at 20 november 2023
    appliedAt: new Date('2023-11-20'),
    // applicantId relates the application to a user by ID
    applicantId: uuid(),
    // projectId and roleId are left empty. They could also be uuid(). As long as the type is right, it doesn't matter.
    projectId: '',
    roleId: '',
  },
]
```

`id`, `projectId` and `roleId` are filled in a loop in the seed to get consistent data. This has set up the base data to fill the table of `Project applications`

## Seed file

This file loops over the hardcoded data in the `data file`.

### Seed imports

---

- `languageMap` imports a list of languages from the file named languages that contains pretty much every language in use. We only use two from there, English and Finnish.

- `client` is needed to access prisma for filling the tables with data.

- Next imports are the hardcoded data structures from the `data file`. These are needed to limit the repetitiveness of code and to have pre-existing data ready to be used.

- `generateReservables` is related to VarausApp. It creates the data for that.

- `ApplicationStatus` imports the enum that contains application statuses ({OPEN, REJECTED, ACCEPTED}) from `prisma`

### Seed code

---

The `main` function contains all the code that fills the database with data. Do **not** enter `client.$disconnect()` into the main function as it is being handled when the main function is called.

```typescript
async function main() {
  // All code goes in here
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
```

Currently there are two ways the data is being created inside the main function, both involve `for loops`. `for (const variable)` is used when almost all the data is set in the `data file`. `for (let i = 0; i < 12; i++)` is used for less random data and create more than is set in the `data file`.

## For (const) example

```typescript
// Uses function in data file to create 40 random students. This number can be changed for less or more users.
const fakeUsers = generateFakeStudents(40)
// Loops through sample users and freshly created fake users and assigns them into user constant.
// The amount of users created is tied to the amount of `fakeUsers` created.
for (const user of [...hardcodedSampleUsers, ...fakeUsers]) {
  // These two pick a random item from the specified hardcoded data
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
            // You can also assign hard data here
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
```

## For (let i = 0; i < 12; i++) example

```typescript
// Enum imported from the database and taken into use here
const statusTypes = [
  ApplicationStatus.OPEN,
  ApplicationStatus.ACCEPTED,
  ApplicationStatus.REJECTED,
]
// This will create 12 different applications on projects. This number can be changed to create less or more.
for (let i = 0; i < 12; i++) {
  // Indexing is used here to keep the applications unique
  const randomUser = user[i]
  const project = hardcodedProjects[i % 3]
  const role = hardcodedRoles[i % 4]
  const application = hardcodedProjectApplications[i % 3]
  // Creates an ID for applications based on the index number
  const applicationId = 'Application' + i
  // Selects a random status type from ApplicationStatus
  const status = randomItem(statusTypes)

  try {
    // This is important! It finds the related table from prisma and creates the table & data with specified values.
    await client.applicationsOnProject.create({
      data: {
        // Unpacks the hardcodedProjectApplications data
        ...application,
        // Rewrites the existing data with new data
        id: applicationId,
        status: status,
        applicantId: randomUser.id,
        projectId: project.id,
        roleId: role.id,
      },
    })
    // These logs are important to know if creation was successful or not.
    console.log(`Created application on "${project.id}"`)
  } catch (err) {
    console.log(err)
    console.log(`Failed to create application on "${project.id}"`)
  }
}
```

References:

- [Faker](https://github.com/faker-ruby/faker/tree/main)
- [Bcrypt](https://www.npmjs.com/package/bcrypt)
- [Uuid](https://www.techtarget.com/searchapparchitecture/definition/UUID-Universal-Unique-Identifier)
