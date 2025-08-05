import { Prisma, Privilege } from "@prisma/client"
import bcrypt from "bcrypt"
import crypto from "crypto"
import { StatusCodes } from "http-status-codes"
import path from "path"
import { client } from "../../db/prisma"
import { AllPaginatedUsersFilter } from "../../types/request-filter"
import { emailUtils } from "../../utils/email"
import env from "../../utils/env"
import { RequestError } from "../../utils/errors"
import { UpdateUserInput } from "./user.types"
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
  const filter = {
    take: filterOptions?.take,
    offset: filterOptions?.offset ?? 0,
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

  const splitNames = filter.name.trim().split(" ")

  const conditions = {
    user: {
      OR: [
        {
          AND: [
            {
              firstName: {
                contains: splitNames[0],
                mode: Prisma.QueryMode.insensitive,
              },
            },
            {
              lastName: {
                contains: splitNames?.[1] ?? "",
                mode: Prisma.QueryMode.insensitive,
              },
            },
          ],
        },
        {
          AND: [
            {
              firstName: {
                contains: splitNames?.[1] ?? "",
                mode: Prisma.QueryMode.insensitive,
              },
            },
            {
              lastName: {
                contains: splitNames[0],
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
    ...(filter?.take && { take: filter.take }),
    skip: filter.offset,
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

const getAllStudents = async (filterOptions?: AllPaginatedUsersFilter) => {
  const filter = {
    take: filterOptions?.take,
    offset: filterOptions?.offset ?? 0,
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

  let activityConditions = {}
  let studentProfileConditions = {}

  if (filter.activityStatus === "ACTIVE") {
    activityConditions = { positions: { some: { leftAt: null } } }
  } else if (filter.activityStatus === "INACTIVE") {
    activityConditions = { positions: { every: { leftAt: { not: null } } } }
  } else if (filter.activityStatus === "GRADUATED") {
    studentProfileConditions = { graduationDate: { not: null } }
  }

  const splitNames = filter.name.trim().split(" ")

  const paginationFilter = {
    ...activityConditions,
    OR: [
      {
        AND: [
          {
            firstName: {
              contains: splitNames[0],
              mode: Prisma.QueryMode.insensitive,
            },
          },
          {
            lastName: {
              contains: splitNames?.[1] ?? "",
              mode: Prisma.QueryMode.insensitive,
            },
          },
        ],
      },
      {
        AND: [
          {
            firstName: {
              contains: splitNames?.[1] ?? "",
              mode: Prisma.QueryMode.insensitive,
            },
          },
          {
            lastName: {
              contains: splitNames[0],
              mode: Prisma.QueryMode.insensitive,
            },
          },
        ],
      },
      {
        studentProfile: {
          studyTrack: {
            fullName: {
              contains: filter.name,
              mode: Prisma.QueryMode.insensitive,
            },
          },
        },
      },
    ],
    studentProfile: {
      ...studentProfileConditions,
      enrollmentYear: {
        in: filter.years?.map(Number),
      },
    },
    coursesOnStudent: {
      some: {
        courseId: { in: filter.courses },
      },
    },
  }

  const data = await client.account.findMany({
    distinct: ["id"],
    where: {
      user: {
        ...paginationFilter,
      },
    },
    select: userUtils.accountAdminSelectInput,
    ...(filter?.take && { take: filter.take }),
    skip: filter.offset,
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
    studentProfileData != undefined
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
    text:
      "Welcome to Project Gate Here is your created account credentials \n" +
      `username: ${input.username} \n` +
      `password: ${input.password}\n` +
      "Good Luck, Have Fun!",
  })
  if (env.REQUIRE_EMAIL_CONFIRMATION) {
    await emailUtils.sendMail({
      email: input.username,
      subject: "Confirm your email",
      text: `Click on the link to confirm your email: ${env.FRONTEND_HOST}/verify-email?token=${emailConfirmationToken}`,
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

  const data: Prisma.AccountUpdateInput = {
    user: {
      update: {
        firstName: input.firstName,
        lastName: input.lastName,
        bio: input.bio,
        isAvailable: input.isAvailable,
        studentProfile: {
          update: {
            studyTrackId: input.studyTrack,
          },
        },
      },
    },
  }

  if (input.email && input.email !== account.username) {
    const exists = await client.account.findUnique({
      where: { username: input.email },
    })
    if (exists) {
      throw new RequestError(StatusCodes.CONFLICT, "Email already in use")
    }
    data.username = input.email
  }

  if (input.id && input.id !== account.id) {
    const exists = await client.account.findUnique({
      where: { id: input.id },
    })
    if (exists) {
      throw new RequestError(StatusCodes.CONFLICT, "ID already in use")
    }
    data.id = input.id
  }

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
    data.password = await bcrypt.hash(input.NewPassword, 10)
  }

  await client.account.update({
    where: unique,
    data,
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

  const updatedAccount = await client.account.update({
    where: { id: confirmedToken.accountId },
    data: {
      isEmailConfirmed: true,
    },
  })

  console.log("Updated account: ", updatedAccount)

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
        subject: "Password reset request",
        text: `Ola! It seems you dare to forget 
      your password and now I need to do some magic tricks to make YOU able to
      log back into all mighty Project Gate! Here is your reset link: ${resetLink}`,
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
    subject: "Password been reset",
    text: `Ola! It seems your password has been reset. 
    Please contact someone if you didn't do this.

    Best Regards, Project Gate BOT`,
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
