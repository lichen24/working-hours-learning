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

/**
 * Function to get student profile by user's ID
 *
 * @param unique - user's ID
 * @returns - A student profile object
 */
const getStudentProfileByUserId = async (
  unique: Prisma.StudentProfileWhereUniqueInput
) => {
  const studentProfile = await client.studentProfile.findUnique({
    where: unique,
  })

  if (!studentProfile) {
    throw new RequestError(
      StatusCodes.NOT_FOUND,
      "Student profile not found for this user!"
    )
  }
  return studentProfile
}

export const studentProfileService = {
  updateStudentProfile,
  getStudentProfileByUserId,
}
