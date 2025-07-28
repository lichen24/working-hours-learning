import { Prisma } from "@prisma/client"
import { StatusCodes } from "http-status-codes"
import { client } from "../../../db/prisma"
import { RequestError } from "../../../utils/errors"

const getStudentProfileByUserId = async (
  unique: Prisma.StudentProfileWhereUniqueInput
) => {
  return await client.studentProfile.findUniqueOrThrow({
    where: unique,
  })
}

const getYearlyStatistics = async () => {
  const enrollmentYears = await client.studentProfile.findMany({
    select: { enrollmentYear: true },
    distinct: ["enrollmentYear"],
    orderBy: { enrollmentYear: "asc" },
  })
  return enrollmentYears
}

const updateStudentProfile = async (
  unique: Prisma.StudentProfileWhereUniqueInput,
  input: Prisma.StudentProfileUncheckedUpdateInput
) => {
  const existingStudentProfile = await client.studentProfile.findUnique({
    where: unique,
    include: { studyTrack: true, competenceTrack: true },
  })

  if (!existingStudentProfile) {
    throw new RequestError(StatusCodes.NOT_FOUND, "Student profile not found")
  }

  await client.studentProfile.update({
    where: unique,
    data: {
      studyTrackId: input.studyTrackId,
      competenceTrackId: input.competenceTrackId,
      enrollmentYear: input.enrollmentYear,
      graduationDate: input.graduationDate,
      studentId: input.studentId,
    },
  })
}

const updateStudentProfileGraduations = async (
  where: Prisma.StudentProfileWhereInput,
  data: Prisma.StudentProfileUpdateInput
) => {
  await client.studentProfile.updateMany({ where, data })
}

export const studentProfileService = {
  getStudentProfileByUserId,
  getYearlyStatistics,
  updateStudentProfile,
  updateStudentProfileGraduations,
}
