import { Prisma } from "@prisma/client"

type PrismaStudentProfilePayload = Prisma.StudentProfileGetPayload<{
  select: typeof profileSelectInput
}>

const profileSelectInput = Prisma.validator<Prisma.StudentProfileSelect>()({
  id: true,
  enrollmentYear: true,
  studyTrack: { select: { id: true, shortName: true } },
  competenceTrack: { select: { id: true, shortName: true } },
  //Remove shortTrackName, isn't included in the current database
  // shortTrackName: true,
})

const generateShortName = async (
  profile: PrismaStudentProfilePayload
): Promise<string | null> => {
  if (!profile.studyTrack || !profile.competenceTrack) {
    return null
  }
  const shortStudy = profile.studyTrack.shortName
  const shortCompetence = profile.competenceTrack?.shortName
  const shortYear = profile.enrollmentYear.toString().slice(-2)

  const shortName = `${shortStudy.toUpperCase()}${shortYear}${shortCompetence.toUpperCase()}`

  return shortName
}

export const profileUtils = {
  generateShortName,
  profileSelectInput,
}
