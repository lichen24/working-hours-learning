import { StudentProfile } from "@prisma/client";
import client from "../../../db/prisma";

const getStudentProfileByUserId = async (userId: string) => {
  return await client.studentProfile.findUnique({
    where: { id: userId },
  });
};

const createOrModifyStudentProfile = async (
  userId: string,
  profile: Omit<StudentProfile, "id">
) => {
  await client.studentProfile.upsert({
    where: { id: userId },
    update: profile,
    create: { id: userId, ...profile },
  });
};

export const studentProfileService = {
  getStudentProfileByUserId,
  createOrModifyStudentProfile,
};
