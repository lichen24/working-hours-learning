import client from "../../db/prisma";
import { createPlaybook } from "./playbook.validator";
import { z } from "zod";

const create = async ( input: z.infer<typeof createPlaybook>) => {
    const newEntry = await client.playBookEntry.create({
      data: {
        ...input
      },
    });
    return newEntry;
  }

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