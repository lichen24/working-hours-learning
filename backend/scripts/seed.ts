import { Prisma, PrismaClient } from "@prisma/client";
import { faker } from "@faker-js/faker";
import bcrypt from "bcrypt";
const prisma = new PrismaClient();

async function main() {
  await resetDatabase();

  await createUsers();
}

async function resetDatabase() {
  await prisma.user.deleteMany();
}

async function createUsers() {
  const simplePassword = await bcrypt.hash("password", 10);

  const users = Array.from({ length: 10 }).map(
    () =>
      ({
        firstName: faker.person.firstName(),
        lastName: faker.person.lastName(),
        bio: faker.lorem.sentence(),
        email: faker.internet.email(),
        password: simplePassword,
        isEmailConfirmed: true,
        privilege: "STUDENT",
      }) as Prisma.UserCreateManyInput
  );

  users.push({
    firstName: "John",
    lastName: "Doe",
    bio: faker.lorem.sentence(),
    email: "student@edu.turkuamk.fi",
    password: simplePassword,
    isEmailConfirmed: true,
    privilege: "STUDENT",
  });

  users.push({
    firstName: "Jane",
    lastName: "Smith",
    bio: faker.lorem.sentence(),
    email: "admin@turkuamk.fi",
    password: simplePassword,
    isEmailConfirmed: true,
    privilege: "ADMIN",
  });

  users.push({
    firstName: "Joe",
    lastName: "Bloggs",
    email: "staff@turkuamk.fi",
    bio: faker.lorem.sentence(),
    password: simplePassword,
    isEmailConfirmed: true,
    privilege: "STAFF",
  });

  await prisma.user.createMany({
    data: users,
  });

  console.log("Seed data created successfully!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
