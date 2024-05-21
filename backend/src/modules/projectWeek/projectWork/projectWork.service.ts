import client from "../../../db/prisma";
import {
  ProjectWorkValidator,
  createProjectWork,
} from "./projectWork.validator";
import { z } from "zod";
import { Prisma } from "@prisma/client";

//Service for creating projectwork
const create = async (input: z.infer<typeof createProjectWork>["body"]) => {
  return await client.projectWork.create({
    data: {
      ...input,
    },
  });
};

const sent = async (
  weekId: string,
  data: z.infer<typeof ProjectWorkValidator.sentProjectWork>["body"]
) => {
  return await client.projectWork.updateMany({
    where: { weekId: weekId },
    data,
  });
};

//Service for getting existing projectWork
const get = async (unique: Prisma.ProjectWorkWhereUniqueInput) => {
  return await client.projectWork.findUnique({
    where: unique,
  });
};
const getall = async (weekId: string) => {
  return await client.projectWork.findMany({
    where: { weekId: weekId },
  });
};

const projectWorkService = {
  create,
  get,
  sent,
  getall,
};

export default projectWorkService;
