import { Prisma } from "@prisma/client"
import bcrypt from "bcrypt"
import crypto from "crypto"
import * as fs from "fs/promises"
import { StatusCodes } from "http-status-codes"
import path from "path"
import { z } from "zod"
import client from "../../db/prisma"
import { emailUtils } from "../../utils/email"
import env from "../../utils/env"
import { RequestError } from "../../utils/errors"
import { userValidator } from "./user.validator"

export const USER_PROFILE_IMAGES = path.join(
  process.cwd(),
  "uploads",
  "profile-images"
)

const create = async (
  input: z.infer<typeof userValidator.createUserValidation>["body"]
) => {
  if (!isCommonPassword(input.password)) {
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

const confirmUserEmail = async (userId: string, token: string) => {
  await client.user.update({
    where: { id: userId, emailConfirmationToken: token },
    data: {
      isEmailConfirmed: true,
      emailConfirmationToken: null,
    },
  })
}

const update = async (
  userId: string,
  input: z.infer<typeof userValidator.updateUserValidation>["body"]
) => {
  // This is to update the user password correctly
  if (input.password) {
    if (!isCommonPassword(input.password)) {
      throw new RequestError(StatusCodes.BAD_REQUEST, "Password is too common")
    }

    input.password = await bcrypt.hash(input.password, 10)
  }

  await client.user.update({
    where: { id: userId },
    data: {
      ...input,
    },
  })
}

const remove = async (userId: string) => {
  await client.user.delete({
    where: { id: userId },
  })
}

const getAll = async () => {
  return await client.user.findMany()
}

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

/**
 *  This user object should not be returned to the client.
 *  Only for backend usage.
 *
 * @param {Prisma.UserWhereUniqueInput} unique - The unique identifier of the user
 */
const get = async (unique: Prisma.UserWhereUniqueInput) => {
  const user = await client.user.findUnique({
    where: unique,
  })

  if (!user) {
    throw new RequestError(StatusCodes.NOT_FOUND, "User not found")
  }

  return user
}

/**
 * Lightweight version of the user data.
 * Can be returned to the client
 * @param {Prisma.UserWhereUniqueInput} unique - The unique identifier(s) of the user
 */
const getSimple = async (unique: Prisma.UserWhereUniqueInput | string[]) => {
  const select = {
    bio: true,
    firstName: true,
    lastName: true,
    email: true,
    id: true,
    privilege: true,
    lastLogin: true,
  };

  if (Array.isArray(unique)) {
    // FIXME: only searching through user id's for now
    return await client.user.findMany({
      where: { id: { in: unique } },
      select,
    });
  }

  return await client.user.findUnique({
    where: unique,
    select,
  });
};

/**
 * Full profile of the user.
 * Can be returned to the client
 * @param {Prisma.UserWhereUniqueInput} unique - The unique identifier of the user
 */
const getUserProfile = async (unique: Prisma.UserWhereUniqueInput) => {
  return await client.user.findUnique({
    where: unique,
    select: {
      firstName: true,
      lastName: true,
      bio: true,
      email: true,
      privilege: true,
      lastLogin: true,
      roles: {
        select: {
          role: {
            select: {
              name: true,
            },
          },
          isInterested: true,
        },
      },
      skills: {
        select: {
          skill: {
            select: {
              name: true,
            },
          },
          isDesired: true,
        },
      },
      studentProfile: {
        select: {
          hasGraduated: true,
          enrollmentYear: true,
          studyTrack: {
            select: {
              name: true,
            },
          },
          competenceTrack: {
            select: {
              name: true,
            },
          },
        },
      },
    },
  })
}

const isCommonPassword = async (password: string) => {
  const filename = path.join(process.cwd(), "assets", "common_passwords.txt")
  const contents = await fs.readFile(filename, "utf-8")
  return contents.includes(password)
}

/**
 * Retruns the user object with the profile icon id
 */
const getUserLogo = async (unique: Prisma.UserWhereUniqueInput) => {
  const user = await client.user.findUnique({
    where: unique,
    select: {
      id: true,
      profileIconId: true,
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
  remove,
  get,
  getSimple,
  getAll,
  getUserProfile,
  getUserLogo,
  isCommonPassword,
  getPrivilege,
  confirmUserEmail,
}

export default userService
