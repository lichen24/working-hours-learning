import client from "../../../db/prisma";
import { createProjectWork } from "./projectWork.validator";
import { z } from "zod";
import { Prisma } from "@prisma/client";

//Service for creating projectwork
const create = async (input: z.infer<typeof createProjectWork>) => {
  return await client.projectWork.create({
    data: {
      ...input,
    },
  });
};

//Service for getting existing projectWork
const get = async (unique: Prisma.ProjectWorkWhereUniqueInput) => {
  return await client.projectWork.findUnique({
    where: unique,
  });
};

const projectWorkService = {
  create,
  get,
};

export default projectWorkService;
