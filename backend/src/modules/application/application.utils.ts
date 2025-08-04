import { Prisma } from "@prisma/client"

type PrismaApplicationSimplePayload = Prisma.ApplicationsOnProjectGetPayload<{
  select: typeof applicationSelectInput
}>

const applicationSelectInput =
  Prisma.validator<Prisma.ApplicationsOnProjectSelect>()({
    id: true,
    status: true,
    body: true,
    priority: true,
    appliedAt: true,
    applicant: {
      select: {
        id: true,
        firstName: true,
        lastName: true,
        account: { select: { username: true } },
        bio: true,
        skills: { select: { skill: true } },
        studentProfile: {
          select: {
            enrollmentYear: true,
            studyTrack: { select: { fullName: true, shortName: true } },
            competenceTrack: { select: { fullName: true } },
          },
        },
      },
    },
    project: {
      select: {
        id: true,
        name: true,
      },
    },
    role: true,
  })

const applicationOnProjectSimpleResponseMap = (
  application: PrismaApplicationSimplePayload
) => ({
  id: application.id,
  status: application.status,
  body: application.body,
  priority: application.priority,
  appliedAt: application.appliedAt,
  applicant: application.applicant,
  project: application.project,
  role: application.role,
})

export const applicationUtils = {
  applicationSelectInput,
  applicationOnProjectSimpleResponseMap,
}
