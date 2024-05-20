import { Prisma, PrismaClient } from "@prisma/client";
import { faker } from "@faker-js/faker";
import bcrypt from "bcrypt";
const prisma = new PrismaClient();

async function main() {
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
      } as Prisma.UserCreateManyInput)
  );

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
