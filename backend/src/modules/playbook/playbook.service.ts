import client from "../../db/prisma";
import { createPlaybook, getSemesterFromMonth } from "./playbook.validator";
import { z } from "zod";

//Used for creating the playbook entry
const create = async (input: z.infer<typeof createPlaybook>) => {
  //Getting current month, +1 is needed because months start from 0 (january = 0 etc.)
  const currentMonth = new Date().getMonth() + 1;

  //Adding the semester and using a function in validator which checks which semester it is
  const semester = getSemesterFromMonth(currentMonth);
  //Combining the data
  const dataWithSemester = {
    ...input,
    semester,
  };

  //Creating the new entry according to the combined data
  const newEntry = await client.playBookEntry.create({
    data: dataWithSemester,
  });
  return newEntry;
};

//Function to get all playbook entries
const getAll = async () => {
  return await client.playBookEntry.findMany();
};

//Function to get single playbook entries using ID (api/v1/playbook/:id)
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
