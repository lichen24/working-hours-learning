import { Prisma } from "@prisma/client"
import { StatusCodes } from "http-status-codes"
import { client } from "../../../db/prisma"
import { RequestError } from "../../../utils/errors"

// Function to get student profile by user's ID
const getStudentProfileByUserId = async (
  unique: Prisma.StudentProfileWhereUniqueInput
) => {
  const studentProfile = await client.studentProfile.findUnique({
    where: unique,
  })

  if (!studentProfile) {
    throw new RequestError(StatusCodes.NOT_FOUND, "Student profile not found!")
  }
  return studentProfile
}

// Function to update user's student profile
const updateStudentProfile = async (
  unique: Prisma.StudentProfileWhereUniqueInput,
  input: Prisma.StudentProfileUncheckedUpdateInput
) => {
  const existingStudentProfile = await client.studentProfile.findUnique({
    where: unique,
    include: { studyTrack: true, competenceTrack: true },
  })

  if (!existingStudentProfile) {
    throw new RequestError(StatusCodes.NOT_FOUND, "Student profile not found!")
  }

  await client.studentProfile.update({
    where: unique,
    data: {
      studyTrackId: input.studyTrackId,
      competenceTrackId: input.competenceTrackId,
      enrollmentYear: input.enrollmentYear,
    },
  })
}

export const studentProfileService = {
  getStudentProfileByUserId,
  updateStudentProfile,
}
