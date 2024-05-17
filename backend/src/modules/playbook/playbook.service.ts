import client from "../../db/prisma";
import { createPlaybook } from "./playbook.validator";
import { z } from "zod";

const create = async ( input: z.infer<typeof createPlaybook>) => {
  try {
    const existingEntry = await client.playBookEntry.findUnique({
    
      where: {
        id: input.id,
      },
    });
    console.log(existingEntry);
    if (existingEntry) {
      return { error: `Entry with id ${input.id} already exists` };
    }

    const newEntry = await client.playBookEntry.create({
      data: {
        ...input
      },
    });

    return newEntry;
  } catch (error) {
    return {error: "Internal Server Error"};
  }
};

const getAll = async () => {
  return await client.playBookEntry.findMany();
};

const playbookService = {
  create,
  getAll
};

export default playbookService;