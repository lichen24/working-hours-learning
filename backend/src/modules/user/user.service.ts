import crypto from "node:crypto"
import path from "node:path"
import { Prisma, Privilege } from "@prisma/client"
import bcrypt from "bcrypt"
import { StatusCodes } from "http-status-codes"
import { client } from "../../db/prisma"
import type { AllPaginatedUsersFilter } from "../../types/request-filter"
import { emailUtils } from "../../utils/email"
import env from "../../utils/env"
import { RequestError } from "../../utils/errors"
import type { UpdateUserInput } from "./user.types"
import { userUtils } from "./user.utils"

export const USER_PROFILE_IMAGES = path.join(
  process.cwd(),
  "uploads",
  "profile-images"
)

const getUser = async (unique: Prisma.AccountWhereUniqueInput) => {
  return await client.account.findUniqueOrThrow({
    where: unique,
    select: userUtils.accountSelectInput,
  })
}

const getAllUsers = async (filterOptions?: AllPaginatedUsersFilter) => {
  const page = Number(filterOptions?.page ?? 1)
  const take = Number(filterOptions?.take ?? 10)
  const offset = (page - 1) * take

  const filter = {
    take,
    offset,
    name: String(filterOptions?.name ?? ""),
    sortBy: filterOptions?.sortBy ?? "privilege",
    orderBy: filterOptions?.orderBy ?? "asc",
  }

  let orderBy = {}
  if (filter.sortBy === "privilege") {
    orderBy = [
      { privilege: filter.orderBy },
      { user: { lastName: "asc" } },
      { user: { firstName: "asc" } },
    ]
  }

  const normalizedSearchName = filter.name.replace(/_/g, " ").trim()
  const [firstNameSearch = "", lastNameSearch = ""] = normalizedSearchName
    .split(/\s+/)
    .filter(Boolean)

  const conditions = {
    privilege: { notIn: [Privilege.SUPERADMIN, Privilege.TEACHER] },
    user: {
      OR: [
        {
          AND: [
            {
              firstName: {
                contains: firstNameSearch,
                mode: Prisma.QueryMode.insensitive,
              },
            },
            {
              lastName: {
                contains: lastNameSearch,
                mode: Prisma.QueryMode.insensitive,
              },
            },
          ],
        },
        {
          AND: [
            {
              firstName: {
                contains: lastNameSearch,
                mode: Prisma.QueryMode.insensitive,
              },
            },
            {
              lastName: {
                contains: firstNameSearch,
                mode: Prisma.QueryMode.insensitive,
              },
            },
          ],
        },
      ],
    },
  }

  const data = await client.account.findMany({
    where: conditions,
    select: userUtils.accountSimpleSelectInput,
    take,
    skip: offset,
    orderBy,
  })

  const count = await client.account.count({
    where: conditions,
  })

  return { data, count }
}

const getUserSimple = async (unique: Prisma.AccountWhereUniqueInput) => {
  return await client.account.findUniqueOrThrow({
    where: unique,
    select: userUtils.accountSimpleSelectInput,
  })
}

const getUsersSimple = async (input: Prisma.AccountWhereInput) => {
  return await client.account.findMany({
    where: input,
    select: userUtils.accountSimpleSelectInput,
  })
}

const getUserLogo = async (unique: Prisma.UserWhereUniqueInput) => {
  return await client.user.findUniqueOrThrow({
    where: unique,
    select: {
      id: true,
    },
  })
}

const getPrivilege = async (unique: Prisma.AccountWhereUniqueInput) => {
  return await client.account.findUniqueOrThrow({
    where: unique,
    select: {
      id: true,
      privilege: true,
    },
  })
}

const getAdminDashboardData = async () => {
  const available = await client.user.count({
    where: { isAvailable: true },
  })
  const unavailable = await client.user.count({
    where: { isAvailable: false },
  })

  const intern = await client.coursesOnStudent.count({
    where: {
      course: {
        name: { contains: "internship", mode: "insensitive" },
        isActive: true,
      },
    },
  })

  return { available, unavailable, intern }
}

const getAllUserNamesAndIds = async () => {
  return await client.account.findMany({
    where: {
      privilege: { not: Privilege.SUPERADMIN },
      NOT: {
        user: {
          studentProfile: {
            graduationDate: { not: null },
          },
        },
      },
    },
    select: {
      user: {
        select: {
          id: true,
          firstName: true,
          lastName: true,
        },
      },
    },
  })
}

const getAllStudents = async (filterOptions?: AllPaginatedUsersFilter) => {
  const page = Number(filterOptions?.page ?? 1)
  const take = Number(filterOptions?.take ?? 10)
  const offset = (page - 1) * take
  const filter = {
    take,
    offset,
    courses: filterOptions?.courses ?? undefined,
    name: String(filterOptions?.name ?? ""),
    years: filterOptions?.years ?? undefined,
    activityStatus: filterOptions?.status ?? undefined,
    sortBy: filterOptions?.sortBy ?? undefined,
    orderBy: filterOptions?.orderBy ?? "asc",
  }

  let orderBy = {}
  if (filter.sortBy === "name") {
    orderBy = [
      { user: { lastName: filter.orderBy } },
      { user: { firstName: filter.orderBy } },
    ]
  }
  if (filter.sortBy === "availability") {
    orderBy = [
      { user: { isAvailable: filter.orderBy } },
      { user: { lastName: "asc" } },
      { user: { firstName: "asc" } },
    ]
  }

  const activityConditions = []
  const studentProfileConditions = []

  if (filter.activityStatus?.length) {
    if (filter.activityStatus.includes("ACTIVE")) {
      activityConditions.push({
        positions: {
          some: { leftAt: null },
        },
      })
      studentProfileConditions.push({ graduationDate: null })
    }
    if (filter.activityStatus.includes("INACTIVE")) {
      activityConditions.push({
        positions: {
          none: { leftAt: null },
        },
      })
      studentProfileConditions.push({ graduationDate: null })
    }
    if (filter.activityStatus.includes("GRADUATED")) {
      studentProfileConditions.push({ graduationDate: { not: null } })
    }
  }

  const normalizedSearchName = filter.name.replace(/_/g, " ").trim()
  const [firstNameSearch = "", lastNameSearch = ""] = normalizedSearchName
    .split(/\s+/)
    .filter(Boolean)

  const paginationFilter = {
    ...(activityConditions.length > 0 && { OR: activityConditions }),
    AND: [
      {
        OR: [
          {
            AND: [
              {
                firstName: {
                  contains: firstNameSearch,
                  mode: Prisma.QueryMode.insensitive,
                },
              },
              {
                lastName: {
                  contains: lastNameSearch,
                  mode: Prisma.QueryMode.insensitive,
                },
              },
            ],
          },
          {
            AND: [
              {
                firstName: {
                  contains: lastNameSearch,
                  mode: Prisma.QueryMode.insensitive,
                },
              },
              {
                lastName: {
                  contains: firstNameSearch,
                  mode: Prisma.QueryMode.insensitive,
                },
              },
            ],
          },
          {
            studentProfile: {
              studyTrack: {
                fullName: {
                  contains: normalizedSearchName,
                  mode: Prisma.QueryMode.insensitive,
                },
              },
            },
          },
        ],
      },
    ],
    ...(studentProfileConditions.length > 0 || filter.years !== undefined
      ? {
          studentProfile: {
            ...(studentProfileConditions.length > 0 && {
              OR: studentProfileConditions,
            }),
            ...(filter.years !== undefined && {
              enrollmentYear: {
                in: filter.years?.map(Number),
              },
            }),
          },
        }
      : {}),
    ...(filter.courses !== undefined
      ? {
          coursesOnStudent: {
            some: {
              courseId: { in: filter.courses },
            },
          },
        }
      : {}),
  }
  const data = await client.account.findMany({
    distinct: ["id"],
    where: {
      user: {
        ...paginationFilter,
      },
    },
    select: userUtils.accountAdminSelectInput,
    take,
    skip: offset,
    orderBy,
  })
  const count = await client.account.count({
    where: {
      user: {
        ...paginationFilter,
      },
    },
  })

  return { data, count }
}

const create = async (
  input: Prisma.AccountCreateInput,
  userInput: Prisma.UserCreateWithoutAccountInput,
  studentProfileData: Prisma.StudentProfileCreateInput
) => {
  const existingUser = await client.account.findUnique({
    where: { username: input.username },
  })

  if (existingUser) {
    throw new RequestError(StatusCodes.CONFLICT, "Username already in use")
  }

  if (await userUtils.isCommonPassword(input.password)) {
    throw new RequestError(StatusCodes.BAD_REQUEST, "Password is too common")
  }

  const hash = await bcrypt.hash(input.password, 10)

  const account = await client.account.create({
    data: {
      ...input,
      password: hash,
      user: {
        create: {
          bio: "",
          ...userInput,
          studentProfile: {
            create: {
              ...studentProfileData,
            },
          },
        },
      },
    },
  })

  const emailConfirmationToken = crypto.randomBytes(12).toString("hex")
  await client.accountConfirmationToken.create({
    data: {
      token: emailConfirmationToken,
      type: "EMAIL_CONFIRMATION",
      accountId: account.id,
    },
  })

  if (env.REQUIRE_EMAIL_CONFIRMATION === true) {
    await emailUtils.sendMail({
      email: input.username,
      subject: "Confirm your email",
      text: `Click on the link to confirm your email: ${env.FRONTEND_HOST}/verify-email?token=${emailConfirmationToken}`,
    })
  }
  return account.id
}

const createAsAdmin = async (
  input: Prisma.AccountCreateInput,
  userInput: Prisma.UserCreateWithoutAccountInput,
  studentProfileData?: Prisma.StudentProfileCreateInput
) => {
  const existingUser = await client.account.findUnique({
    where: { username: input.username },
  })

  if (existingUser) {
    throw new RequestError(StatusCodes.CONFLICT, "Username already in use")
  }

  const hash = await bcrypt.hash(input.password, 10)

  const account =
    studentProfileData !== undefined
      ? await client.account.create({
          data: {
            ...input,
            password: hash,
            user: {
              create: {
                ...userInput,
                studentProfile: {
                  create: {
                    ...studentProfileData,
                  },
                },
              },
            },
          },
        })
      : await client.account.create({
          data: {
            ...input,
            password: hash,
            user: {
              create: {
                ...userInput,
              },
            },
          },
        })

  const emailConfirmationToken = crypto.randomBytes(12).toString("hex")
  await client.accountConfirmationToken.create({
    data: {
      token: emailConfirmationToken,
      type: "EMAIL_CONFIRMATION",
      accountId: account.id,
    },
  })

  await emailUtils.sendMail({
    email: input.username,
    subject: "Your newly created Project Gate 2.0 account",
    text: `Welcome to Project Gate Here is your created account credentials \nusername: ${input.username} \npassword: ${input.password}\nGood Luck, Have Fun!`,
  })
  if (env.REQUIRE_EMAIL_CONFIRMATION) {
    await emailUtils.sendMail({
      email: input.username,
      subject: "Confirm your email",
      text: `Click on the link to confirm your email: ${env.FRONTEND_HOST}/verify-email?token=${emailConfirmationToken} \nIf you did not create an account, ignore this message.`,
    })
  }

  return account.id
}

const update = async (
  unique: Prisma.AccountWhereUniqueInput,
  input: UpdateUserInput
) => {
  const account = await client.account.findUniqueOrThrow({
    where: unique,
  })

  let password: string | undefined

  if (input.OldPassword && input.NewPassword) {
    const correct = await bcrypt.compare(input.OldPassword, account.password)
    if (!correct) {
      throw new RequestError(StatusCodes.BAD_REQUEST, "Incorrect password")
    }
    if (await userUtils.isCommonPassword(input.NewPassword)) {
      throw new RequestError(
        StatusCodes.BAD_REQUEST,
        "New password is too common"
      )
    }
    if (await bcrypt.compare(input.NewPassword, account.password)) {
      throw new RequestError(
        StatusCodes.BAD_REQUEST,
        "New password cannot be the same as the old one"
      )
    }
    password = await bcrypt.hash(input.NewPassword, 10)
  }

  await client.account.update({
    where: unique,
    data: {
      username: input.email,
      password: password,
      user: {
        update: {
          firstName: input.firstName,
          lastName: input.lastName,
          bio: input.bio,
          isAvailable: input.isAvailable,
          discordUsername: input.discordUsername,
          linkedInLink: input.linkedInLink,
          studentProfile: {
            update: {
              studyTrackId: input.studyTrack,
              studentId: input.studentId,
            },
          },
        },
      },
    },
  })
}

const updateManyUserAvailability = async (
  where: Prisma.UserWhereInput,
  data: Prisma.UserUpdateInput
) => {
  await client.user.updateMany({ where, data })
}

const confirmUserEmail = async (token: string) => {
  const confirmedToken = await client.accountConfirmationToken.findFirstOrThrow(
    {
      where: { token: token },
    }
  )
  console.log("Confirmed token: ", confirmedToken)

  await client.account.update({
    where: { id: confirmedToken.accountId },
    data: {
      isEmailConfirmed: true,
    },
  })

  await client.accountConfirmationToken.delete({ where: { token } })
}

const remove = async (unique: Prisma.UserWhereUniqueInput) => {
  await client.user.delete({
    where: unique,
  })
}

const requestPasswordReset = async (input: { email: string }) => {
  try {
    const user = await client.account.findUnique({
      where: { username: input.email },
    })

    if (user) {
      const token = crypto.randomBytes(12).toString("hex")
      const expiredAt = new Date(Date.now() + 900000) // 15 minutes

      await client.accountConfirmationToken.create({
        data: {
          token,
          type: "FORGOT_PASSWORD",
          accountId: user.id,
          expiredAt,
        },
      })

      // TODO: .env needs email configs done
      const resetLink = `${process.env.FRONTEND_HOST}/reset-password?token=${token}`

      // TODO: Needs refactoring
      await emailUtils.sendMail({
        email: user.username,
        subject: "Reset your Project Gate password",
        text: `Hey ${user.username},
Looks like you've misplaced your Project Gate password! 
No worries—we've conjured up a reset link for you:

${resetLink}

Click the link to set a new password. If you didn't ask for this, just ignore this message and your account will stay safe.

Cheers,  
The Project Gate Team`,
      })
    }
  } catch {
    throw new RequestError(
      StatusCodes.INTERNAL_SERVER_ERROR,
      "An error occurred while requesting password reset"
    )
  }
}

const verifyToken = async (token: string) => {
  const resetToken = await client.accountConfirmationToken.findFirst({
    where: {
      token,
      type: "FORGOT_PASSWORD",
      expiredAt: {
        gt: new Date(),
      },
    },
    include: {
      account: true,
    },
  })

  if (!resetToken) {
    throw new RequestError(
      StatusCodes.BAD_REQUEST,
      "Invalid or expired reset token"
    )
  }

  return resetToken.account
}

const resetPassword = async (token: string, newPassword: string) => {
  const user = await verifyToken(token)

  if (await userUtils.isCommonPassword(newPassword)) {
    throw new RequestError(StatusCodes.BAD_REQUEST, "Password is too common")
  }

  const isPasswordSameAsOld = await bcrypt.compare(newPassword, user.password)

  if (isPasswordSameAsOld) {
    throw new RequestError(
      StatusCodes.BAD_REQUEST,
      "New password cannot be the same as the old one"
    )
  }

  const hash = await bcrypt.hash(newPassword, 10)

  await client.account.update({
    where: { id: user.id },
    data: {
      password: hash,
    },
  })

  await client.accountConfirmationToken.delete({
    where: { token },
  })

  // TODO: Needs refactoring
  await emailUtils.sendMail({
    email: user.username,
    subject: "Your Project Gate password has been reset",
    text: `Hi ${user.username},

Your password for Project Gate has just been reset successfully.

If you did this, no further action is needed.
If you didn't request this change, please contact our support team immediately to secure your account.

Best regards,
Project Gate Bot`,
  })
}

interface UpdateUserPrivilege {
  userId: string
  newPrivilege: Privilege
}

const updateUserPrivilege = async ({
  userId,
  newPrivilege,
}: UpdateUserPrivilege) => {
  const user = await client.account.findUniqueOrThrow({
    where: { id: userId },
  })

  if (user.privilege === "SUPERADMIN") {
    throw new RequestError(
      StatusCodes.FORBIDDEN,
      "Cannot change privilege of super admin"
    )
  }

  await client.account.update({
    where: { id: userId },
    data: { privilege: newPrivilege },
  })
}

export const userService = {
  getUser,
  getAllUsers,
  getUserSimple,
  getUsersSimple,
  getUserLogo,
  getPrivilege,
  getAdminDashboardData,
  getAllUserNamesAndIds,
  getAllStudents,
  create,
  createAsAdmin,
  update,
  updateManyUserAvailability,
  confirmUserEmail,
  remove,
  requestPasswordReset,
  resetPassword,
  updateUserPrivilege,
}
