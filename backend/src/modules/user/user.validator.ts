import { Privilege } from "@prisma/client"
import { z } from "zod"
import { filterUserSchema } from "../../types/request-filter"
const firstName = z.string().min(1).max(50)
const lastName = z.string().min(1).max(50)
const email = z
  .string()
  .email()
  .transform((email) => email.toLowerCase())
  .refine(
    (email) =>
      email.endsWith("@edu.turkuamk.fi") || email.endsWith("@turkuamk.fi")
  )
const enrollmentYearValidator = z
  .number()
  // for e.g year must be 2023 - 8 so 2015
  .refine((year) => year >= new Date().getUTCFullYear() - 8)
  // You cannot set an enrollment year in the future
  .refine((year) => year <= new Date().getUTCFullYear())

const password = z
  .string()
  .max(40, { message: "Password must be 40 characters or fewer" })
  .min(8, { message: "Password must be at least 8 characters long" })
  .refine((val) => /[A-Z]/.test(val), {
    message: "Password must contain at least one uppercase letter",
  })
  .refine((val) => /[a-z]/.test(val), {
    message: "Password must contain at least one lowercase letter",
  })
  .refine((val) => /\d/.test(val), {
    message: "Password must contain at least one digit",
  })
  .refine((val) => /[\W_]/.test(val), {
    message: "Password must contain at least one special character",
  })

const getUserValidator = z.object({
  query: z.object({
    type: z.enum(["FULL", "SIMPLE"]).default("FULL"),
  }),
  params: z.object({
    userId: z.string().optional(),
  }),
})

const getUsersAdminValidator = z.object({
  query: z.object({
    ...filterUserSchema,
  }),
})

const getUserByIdValidator = z.object({
  params: z.object({
    userId: z.string(),
  }),
})

const createUserValidator = z.object({
  body: z.object({
    firstName,
    lastName,
    email,
    password,
    enrollmentYear: enrollmentYearValidator,
    studyTrackId: z.string(),
    competenceTrackId: z.string(),
    studentId: z.string(),
    courseId: z.string(),
  }),
})

const adminCreateUserValidator = z.object({
  body: z.object({
    firstName,
    lastName,
    email: z.string().email(),
    enrollmentYear: enrollmentYearValidator.optional(),
    studyTrackId: z.string().optional(),
    competenceTrackId: z.string().optional(),
    studentId: z.string().optional(),
    courseId: z.string().optional(),
  }),
})

const superAdminCreateUserValidator = z.object({
  body: z.object({
    firstName,
    lastName,
    email: z.string().email().endsWith("@turkuamk.fi"),
    enrollmentYear: enrollmentYearValidator.optional(),
    studyTrackId: z.string().optional(),
    competenceTrackId: z.string().optional(),
    studentId: z.string().optional(),
    courseId: z.string().optional(),
  }),
})

const updateUserValidator = z.object({
  params: z.object({
    userId: z.string(),
  }),
  body: z.object({
    firstName: firstName.optional(),
    lastName: lastName.optional(),
    email: z.string().email().optional(),
    studentId: z.string().optional(),
    studyTrack: z.string().optional(),
    OldPassword: z.string().optional(),
    NewPassword: password.optional(),
    bio: z.string().max(500).optional(),
    discordUsername: z.string().nullable().optional(),
    linkedInLink: z.string().nullable().optional(),
    isAvailable: z.boolean().optional(),
  }),
})

const updateManyUserAvailabilityValidator = z.object({
  body: z.object({
    isAvailable: z.boolean(),
    users: z.string().array(),
  }),
})

const confirmUserEmailValidator = z.object({
  query: z.object({
    token: z.string(),
  }),
})

const requestPasswordResetValidator = z.object({
  body: z.object({
    email: email,
  }),
})

const resetPasswordValidator = z.object({
  body: z.object({
    resetToken: z.string().min(1, "Reset token is required"),
    newPassword: password,
  }),
})

const updateUserPrivilegeValidator = z.object({
  params: z.object({
    userId: z.string().min(1),
  }),
  body: z.object({
    newPrivilege: z.nativeEnum(Privilege),
  }),
})

export const userValidator = {
  getUserValidator,
  getUsersAdminValidator,
  getUserByIdValidator,
  enrollmentYearValidator,
  createUserValidator,
  adminCreateUserValidator,
  superAdminCreateUserValidator,
  updateUserValidator,
  updateManyUserAvailabilityValidator,
  confirmUserEmailValidator,
  requestPasswordResetValidator,
  resetPasswordValidator,
  updateUserPrivilegeValidator,
}
