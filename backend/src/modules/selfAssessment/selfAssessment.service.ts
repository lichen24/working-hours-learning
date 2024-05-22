import { z } from "zod";
import { Prisma } from "@prisma/client";
import client from "../../db/prisma";

import { createSelfAssessment } from "./selfAssessment.validator";

const create = async (input: z.infer<typeof createSelfAssessment>["body"]) => {
  return await client.selfAssessment.create({
    data: {
      ...input,
    },
  });
};

const get = async (unique: Prisma.SelfAssessmentWhereUniqueInput["id"]) => {
  return await client.selfAssessment.findUnique({
    where: { id: unique },
  });
};

const getAll = async () => {
  return await client.selfAssessment.findMany();
};

const getByUserId = async (
  unique: Prisma.SelfAssessmentWhereUniqueInput["userId"]
) => {
  return await client.selfAssessment.findMany({
    where: { userId: unique },
  });
};

const getByCourseId = async (
  unique: Prisma.SelfAssessmentWhereUniqueInput["courseId"]
) => {
  return await client.selfAssessment.findMany({
    where: { courseId: unique },
  });
};

const getByProjectId = async (
  unique: Prisma.SelfAssessmentWhereUniqueInput["projectId"]
) => {
  return await client.selfAssessment.findMany({
    where: { projectId: unique },
  });
};

export const selfAssessmentService = {
  create,
  get,
  getAll,
  getByUserId,
  getByCourseId,
  getByProjectId,
};
