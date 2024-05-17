import client from "../../db/prisma";
import { createPlaybook, getSemesterFromMonth } from "./playbook.validator";
import { z } from "zod";

const create = async (input: z.infer<typeof createPlaybook>) => {
  const currentMonth = new Date().getMonth() + 1;

  const semester = getSemesterFromMonth(currentMonth);
  const dataWithSemester = {
    ...input,
    semester,
  };

  const newEntry = await client.playBookEntry.create({
    data: dataWithSemester,
  });
  return newEntry;
};

const getAll = async () => {
  return await client.playBookEntry.findMany();
};

const getById = async (id: string) => {
  return await client.playBookEntry.findUnique({
    where: {
      id,
    },
  });
};

const playbookService = {
  create,
  getAll,
  getById,
};

export default playbookService;
