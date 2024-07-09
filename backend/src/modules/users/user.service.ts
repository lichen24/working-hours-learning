import { Prisma } from "@prisma/client"
import bcrypt from "bcrypt"
import crypto from "crypto"
import { StatusCodes } from "http-status-codes"
import path from "path"
import client from "../../db/prisma"
import { emailUtils } from "../../utils/email"
import env from "../../utils/env"
import { RequestError } from "../../utils/errors"
import { userUtils } from "./user.utils"

export const USER_PROFILE_IMAGES = path.join(
  process.cwd(),
  "uploads",
  "profile-images"
)

/**
 * Function to create a new user with student profile
 * Checks if user exists already by email
 * Checks if password is too common
 * Hashes the password
 * Creates email confirmation token and sends the email
 * ! Route for email confirmation not done
 *
 * @param input - Data for creating user
 * @param studentProfileData - Data for creating student profile
 */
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

/**
 * Function to update user's info for currently logged in user
 * If user is updating password check that it isn't too common
 *
 * @param unique - User's ID
 * @param input - Email, first name, last name, password and bio
 */
const update = async (
  unique: Prisma.UserWhereUniqueInput,
  input: Prisma.UserUpdateInput
) => {
  // This is to update the user password correctly
  if (typeof input.password === "string") {
    if (await userUtils.isCommonPassword(input.password)) {
      throw new RequestError(StatusCodes.BAD_REQUEST, "Password is too common")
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

/**
 * Function to confirm user's email
 *
 * @param userId - user's ID
 * @param token - Email confirmation token, which was created at the same time the user was
 */
const confirmUserEmail = async (userId: string, token: string) => {
  await client.user.update({
    where: { id: userId, emailConfirmationToken: token },
    data: {
      isEmailConfirmed: true,
      emailConfirmationToken: null,
    },
  })
}

/**
 * Function to delete a user
 *
 * @param unique - user's ID
 */
const remove = async (unique: Prisma.UserWhereUniqueInput) => {
  await client.user.delete({
    where: unique,
  })
}

// ! Probably for only backend usage, not used anywhere
const getAll = async () => {
  return await client.user.findMany()
}

/**
 *  Function to get user for backend usage
 *  This user object should not be returned to the client.
 *  ! Only for backend usage!
 *  ! Don't add check if user exists, breaks authentication module
 *
 * @param unique - user's ID
 */
const get = async (unique: Prisma.UserWhereUniqueInput) => {
  return await client.user.findUnique({
    where: unique,
  })
}

/**
 * Function to get full profile of the user.
 * Can be returned to the client
 *
 * @param unique - user's ID
 */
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

/**
 * Function to get users profiles
 * Can be returned to the client
 * ! Not used anywhere
 * ? Why input is user's ID, shouldn't it just be empty?
 *
 * @param input - The unique identifier of the user
 */
const getUsers = async (input: Prisma.UserWhereInput) => {
  return await client.user.findMany({
    where: input,
    select: userUtils.userSelectInput,
  })
}

/**
 * Function to get smaller user's profile return
 * Can be returned to the client
 *
 * @param unique - user's ID
 */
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

/**
 * Function to get smaller profiles for users
 * Can be returned to the client
 * ! Not used anywhere
 * ? Why input is user's ID? Shouldn't it just be empty?
 *
 * @param input - user's ID
 */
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

/**
 * Function to get user's privilege
 *
 * @param unique - user's ID
 * @returns user's ID and privilege
 */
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

const userService = {
  create,
  update,
  confirmUserEmail,
  remove,
  getAll,
  get,
  getUser,
  getUsers,
  getUserSimple,
  getUsersSimple,
  getUserLogo,
  getPrivilege,
}

export default userService
