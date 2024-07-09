import { StudentProfile } from "@prisma/client"
import client from "../../../db/prisma"

/**
 * Function to update user's student profile
 */
const updateStudentProfile = async (
  userId: string,
  profile: Omit<StudentProfile, "id">
) => {
  await client.studentProfile.upsert({
    where: { id: userId },
    update: profile,
    create: { id: userId, ...profile },
  })
}

const getStudentProfileByUserId = async (userId: string) => {
  return await client.studentProfile.findUnique({
    where: { id: userId },
  })
}


export const studentProfileService = {
  updateStudentProfile,
  getStudentProfileByUserId,
}
