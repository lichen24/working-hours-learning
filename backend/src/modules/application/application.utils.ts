import { Prisma } from "@prisma/client"

type PrismaApplicationPayload = Prisma.ApplicationsOnProjectGetPayload<{
  include: typeof applicationIncludeInput
}>

const applicationIncludeInput =
  Prisma.validator<Prisma.ApplicationsOnProjectInclude>()({
    role: true,
    project: true,
    applicant: true,
  })

const applicationOnProjectResponseMap = (
  application: PrismaApplicationPayload
) => ({
  id: application.id,
  status: application.status,
  priority: application.priority,
  appliedAt: application.appliedAt,
  project: {
    id: application.project.id,
    name: application.project.name,
    description: application.project.description,
    type: application.project.type,
  },
  role: application.role,
  applicant: {
    id: application.applicantId,
    firstName: application.applicant.firstName,
    lastName: application.applicant.lastName,
    email: application.applicant.email,
    bio: application.applicant.bio,
  },
})

export const applicationUtils = {
  applicationIncludeInput,
  applicationOnProjectResponseMap,
}
