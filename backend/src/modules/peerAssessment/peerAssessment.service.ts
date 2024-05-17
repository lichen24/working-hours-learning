import client from "../../db/prisma";
import { createPeerAssessment } from "./peerAssessment.validator";
import { z } from "zod";
import { Prisma } from "@prisma/client";

const create = async (input: z.infer<typeof createPeerAssessment>) => {
  return await client.peerAssessment.create({
    data: {
      ...input,
      activeGrade: 3,
      attendanceGrade: 2,
      performanceGrade: 2,
      technicalGrade: 2,
      softSkillsGrade: 2,
      describeGrade: 2,
      workAgainGrade: 2,
    },
  });
};

const get = async (unique: Prisma.PeerAssessmentWhereUniqueInput) => {
  return await client.peerAssessment.findUnique({
    where: unique,
  });
};

const getAll = async () => {
  return await client.peerAssessment.findMany();
};

const projectWeekService = {
  create,
  get,
  getAll,
};

export default projectWeekService;
