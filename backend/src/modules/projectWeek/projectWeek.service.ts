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
  input: z.infer<typeof projectWeekValidator.createProjectWeek>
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

const projectWeekService = {
  create,
  get,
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
