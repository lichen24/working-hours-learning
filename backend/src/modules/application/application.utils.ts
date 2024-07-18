import { Prisma } from "@prisma/client"

type PrismaApplicationPayload = Prisma.ApplicationsOnProjectGetPayload<{
  include: typeof applicationIncludeInput
}>

type PrismaApplicationSimplePayload = Prisma.ApplicationsOnProjectGetPayload<{
  select: typeof applicationSelectInput
}>

const applicationIncludeInput =
  Prisma.validator<Prisma.ApplicationsOnProjectInclude>()({
    role: true,
    project: true,
    applicant: true,
  })

const applicationSelectInput =
  Prisma.validator<Prisma.ApplicationsOnProjectSelect>()({
    id: true,
    status: true,
    priority: true,
    appliedAt: true,
    applicant: {
      select: {
        id: true,
        firstName: true,
        lastName: true,
        email: true,
        bio: true,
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

const applicationOnProjectSimpleResponseMap = (
  application: PrismaApplicationSimplePayload
) => ({
  id: application.id,
  status: application.status,
  priority: application.priority,
  appliedAt: application.appliedAt,
  applicant: application.applicant,
  project: application.project,
  role: application.role,
})

export const applicationUtils = {
  applicationIncludeInput,
  applicationSelectInput,
  applicationOnProjectResponseMap,
  applicationOnProjectSimpleResponseMap,
}
