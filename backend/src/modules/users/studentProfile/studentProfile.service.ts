import { Prisma, StudentProfile } from "@prisma/client"
import client from "../../../db/prisma"
import { RequestError } from "../../../utils/errors"
import { StatusCodes } from "http-status-codes"

/**
 * Function to update user's student profile
 *
 * @param unique - Student profile's ID (matches user's ID)
 * @param input - Study track, competence track and enrollment year
 */
const updateStudentProfile = async (
  unique: Prisma.StudentProfileWhereUniqueInput,
  input: Prisma.StudentProfileUpdateInput
) => {
  const existingStudentProfile = await client.studentProfile.findUnique({
    where: unique,
  })

  if (!existingStudentProfile) {
    throw new RequestError(
      StatusCodes.NOT_FOUND,
      "Student profile not found with this ID!"
    )
  }

  await client.studentProfile.update({
    where: unique,
    data: input,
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
