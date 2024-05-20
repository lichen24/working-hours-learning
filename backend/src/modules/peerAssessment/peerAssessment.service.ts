import { z } from "zod";
import { Prisma } from "@prisma/client";
import client from "../../db/prisma";

import { createPeerAssessment } from "./peerAssessment.validator";

const create = async (input: z.infer<typeof createPeerAssessment>["body"]) => {
  return await client.peerAssessment.create({
    data: {
      ...input,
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
