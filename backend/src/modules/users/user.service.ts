import { Prisma } from "@prisma/client"
import bcrypt from "bcrypt"
import crypto from "crypto"
import { StatusCodes } from "http-status-codes"
import path from "path"
import { client } from "../../db/prisma"
import { emailUtils } from "../../utils/email"
import env from "../../utils/env"
import { RequestError } from "../../utils/errors"
import { userUtils } from "./user.utils"

export const USER_PROFILE_IMAGES = path.join(
  process.cwd(),
  "uploads",
  "profile-images"
)

// ! Probably for only backend usage, not used anywhere
const getAll = async () => {
  return await client.user.findMany()
}

/*
Function to get user for backend usage
This user object should not be returned to the client.
! Only for backend usage!
! Don't add check if user exists, breaks authentication module
*/
const get = async (unique: Prisma.UserWhereUniqueInput) => {
  return await client.user.findUnique({
    where: unique,
  })
}

// Function to get full profile of the user.
// Can be returned to the client
const getUser = async (unique: Prisma.UserWhereUniqueInput) => {
  const user = await client.user.findUnique({
    where: unique,
    select: userUtils.userSelectInput,
  })

  if (!user) {
    throw new RequestError(StatusCodes.NOT_FOUND, "User not found!")
  }
  return user
}

// Function to get users profiles
// Can be returned to the client
const getUsers = async (input: Prisma.UserWhereInput) => {
  return await client.user.findMany({
    where: input,
    select: userUtils.userSelectInput,
  })
}

// Function to get smaller user's profile return
// Can be returned to the client
const getUserSimple = async (unique: Prisma.UserWhereUniqueInput) => {
  const user = await client.user.findUnique({
    where: unique,
    select: userUtils.userSimpleSelectInput,
  })

  if (!user) {
    throw new RequestError(StatusCodes.NOT_FOUND, "User not found")
  }
  return user
}

// Function to get smaller profiles for users
// Can be returned to the client
const getUsersSimple = async (input: Prisma.UserWhereInput) => {
  return await client.user.findMany({
    where: input,
    select: userUtils.userSimpleSelectInput,
  })
}

/**
 * ! This is a placeholder, waits for profile picture implementation, needs refactoring
 */
const getUserLogo = async (unique: Prisma.UserWhereUniqueInput) => {
  const user = await client.user.findUnique({
    where: unique,
    select: {
      id: true,
    },
  })

  if (!user) {
    throw new RequestError(StatusCodes.NOT_FOUND, "User not found")
  }

  return user
}

// Function to get user's privilege
const getPrivilege = async (unique: Prisma.UserWhereUniqueInput) => {
  const user = await client.user.findUnique({
    where: unique,
    select: {
      id: true,
      privilege: true,
    },
  })

  if (!user) {
    throw new RequestError(StatusCodes.NOT_FOUND, "User not found")
  }

  return user
}

//Funtion to get count of users who are avaible for projects
const getIsAvaibleCount = async () => {
  const isAvailable = await client.user.count({
    where: { isAvailable: true },
  })

  const isNotAvailable = await client.user.count({
    where: { isAvailable: false },
  })

  const total = { isAvailable, isNotAvailable }
  return total
}

//Function to get all active students for admin
const getActiveStudents = async () => {
  const activeStudents = await client.user.findMany({
    distinct: ["id"],
    where: {
      positions: {
        some: {
          leftAt: null,
        },
      },
    },
    select: userUtils.userAdminSelectInput,
  })
  return activeStudents
}

//Function to get all inactive students for admin
const getInactiveStudents = async () => {
  const inactiveStudents = await client.user.findMany({
    distinct: ["id"],
    where: {
      positions: {
        every: {
          leftAt: {
            not: null,
          },
        },
      },
    },
    select: userUtils.userAdminSelectInput,
  })
  return inactiveStudents
}

const getGraduatedStudents = async () => {
  const graduatedStudents = await client.user.findMany({
    where: {
      studentProfile: {
        hasGraduated: true,
      },
    },
    select: userUtils.userAdminSelectInput,
  })
  return graduatedStudents
}

// Function to create a new user with student profile
const create = async (
  input: Prisma.UserCreateInput,
  studentProfileData: Prisma.StudentProfileUncheckedCreateInput
) => {
  const existingUser = await get({ email: input.email })
  if (existingUser) {
    throw new RequestError(StatusCodes.CONFLICT, "User already exists")
  }

  if (await userUtils.isCommonPassword(input.password)) {
    throw new RequestError(StatusCodes.BAD_REQUEST, "Password is too common")
  }

  const hash = await bcrypt.hash(input.password, 10)

  const emailConfirmationToken = crypto.randomBytes(12).toString("hex")

  const user = await client.user.create({
    data: {
      ...input,
      password: hash,
      isEmailConfirmed: env.REQUIRE_EMAIL_CONFIRMATION ? false : true,
      emailConfirmationToken,
      studentProfile: {
        create: {
          ...studentProfileData,
        },
      },
    },
  })

  if (env.REQUIRE_EMAIL_CONFIRMATION) {
    await emailUtils.sendMail({
      email: input.email,
      subject: "Confirm your email",
      text: `Click on the link to confirm your email: ${env.BACKEND_HOST}/api/v1/user/confirm-email?token=${emailConfirmationToken}?userId=${user.id}`,
    })
  }
}

// Function to update user's info for currently logged in user
const update = async (
  unique: Prisma.UserWhereUniqueInput,
  input: Prisma.UserUpdateInput
) => {
  const user = await client.user.findUniqueOrThrow({ where: unique })
  // This is to update the user password correctly
  if (typeof input.password === "string") {
    if (await userUtils.isCommonPassword(input.password)) {
      throw new RequestError(StatusCodes.BAD_REQUEST, "Password is too common")
    }

    const isPasswordSameAsOld = await bcrypt.compare(
      input.password,
      user.password
    )

    if (isPasswordSameAsOld) {
      throw new RequestError(
        StatusCodes.BAD_REQUEST,
        "Password same as the old one"
      )
    }

    input.password = await bcrypt.hash(input.password, 10)
  }

  await client.user.update({
    where: unique,
    data: {
      ...input,
    },
  })
}

// Function to confirm user's email
const confirmUserEmail = async (userId: string, token: string) => {
  await client.user.update({
    where: { id: userId, emailConfirmationToken: token },
    data: {
      isEmailConfirmed: true,
      emailConfirmationToken: null,
    },
  })
}

// Function to delete a user
const remove = async (unique: Prisma.UserWhereUniqueInput) => {
  await client.user.delete({
    where: unique,
  })
}

// Password reset request function
const requestPasswordReset = async (input: { email: string }) => {
  try {
    const user = await client.user.findUnique({
      where: { email: input.email },
    })
    if (user) {
      // Generate reset token and save it to user
      const token = crypto.randomBytes(12).toString("hex")
      const expiredAt = new Date(Date.now() + 900000) // Token is valid for 15mins starting when created.

      await client.userConfirmationToken.create({
        data: {
          token,
          type: "FORGOT_PASSWORD",
          userId: user.id,
          expiredAt,
        },
      })
      // .env needs email configs done
      const resetLink = `${process.env.BACKEND_HOST}/api/v1/user/reset-password?token=${token}`

      await emailUtils.sendMail({
        email: user.email,
        subject: "Password reset request",
        text: `Ola! It seems you dare to forget 
      your password and now I need to do some magic tricks to make YOU able to
      log back into all mighty Project Gate! Here is your reset link: ${resetLink}`,
      })
    }
    return {
      message: "If user exists, password reset link sent to email",
    }
  } catch {
    throw new RequestError(
      StatusCodes.INTERNAL_SERVER_ERROR,
      "An error occurred while requesting password reset."
    )
  }
}

// Function to verify reset token
const verifyToken = async (token: string) => {
  const resetToken = await client.userConfirmationToken.findFirst({
    where: {
      token,
      type: "FORGOT_PASSWORD",
      expiredAt: {
        gt: new Date(),
      },
    },
    include: {
      user: true,
    },
  })
  if (!resetToken) {
    throw new RequestError(
      StatusCodes.BAD_REQUEST,
      "Invalid or expired reset token"
    )
  }
  return resetToken.user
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
      "Password same as the old one"
    )
  }

  const hash = await bcrypt.hash(newPassword, 10)

  await client.user.update({
    where: { id: user.id },
    data: {
      password: hash,
    },
  })

  await client.userConfirmationToken.delete({
    where: { token },
  })

  await emailUtils.sendMail({
    email: user.email,
    subject: "Password been reset",
    text: `Ola! It seems your password has been reset. 
    Please contact someone if you didn't do this.

    Best Regards, Project Gate BOT`,
  })
  return { message: "Password reset successful" }
}

const userService = {
  getAll,
  get,
  getUser,
  getUsers,
  getUserSimple,
  getUsersSimple,
  getUserLogo,
  getPrivilege,
  getIsAvaibleCount,
  getActiveStudents,
  getInactiveStudents,
  getGraduatedStudents,
  create,
  update,
  confirmUserEmail,
  remove,
  requestPasswordReset,
  resetPassword,
}

export default userService
