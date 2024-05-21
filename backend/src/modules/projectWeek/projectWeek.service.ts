import client from "../../db/prisma";
import {
  updateProjectWeek,
  createProjectWeek,
  projectWeekValidator,
} from "./projectWeek.validator";
import { number, z } from "zod";
import { Prisma } from "@prisma/client";

//creates week
const create = async (
  input: z.infer<typeof projectWeekValidator.createProjectWeek>["body"]
) => {
  const week = getCurrentWeekNumber();
  return await client.projectWeek.create({
    data: {
      ...input,
      week,
    },
  });
};
//gets existing week
const get = async (unique: Prisma.ProjectWeekWhereUniqueInput) => {
  return await client.projectWeek.findUnique({
    where: unique,
  });
};
//Update existing week
const update = async (
  weekId: string,
  data: z.infer<typeof projectWeekValidator.updateProjectWeek>["body"]
) => {
  await client.projectWeek.update({
    where: { weekId: weekId },
    data,
  });
};

const sent = async (
  weekId: string,
  data: z.infer<typeof projectWeekValidator.sentProjectWeek>["body"]
) => {
  await client.projectWeek.update({
    where: { weekId: weekId },
    data,
  });
};

//Sent Week -> Also sents all ProjectWor'ks or checks they're sent
// TO DO

// Admin Verify Week
// TO DO

const projectWeekService = {
  create,
  get,
  update,
  sent,
};

//Function to get current week seems to work, note considers january 1 to be in first week always and startign from there its not perfect
function getCurrentWeekNumber(): number {
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 1);
  const diff = now.getTime() - start.getTime();
  const oneDay = 1000 * 60 * 60 * 24;
  const dayOfYear = Math.floor(diff / oneDay);
  return Math.ceil((dayOfYear + start.getDay() + 1) / 7);
}

//gives into api console whats the current week is
console.log(`Current week number is: ${getCurrentWeekNumber()}`);

export default projectWeekService;
