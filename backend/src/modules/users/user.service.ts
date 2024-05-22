import { Prisma } from "@prisma/client";
import bcrypt from "bcrypt";
import * as fs from "fs/promises";
import path from "path";
import { z } from "zod";
import client from "../../db/prisma";
import { userValidator } from "./user.validator";

const create = async (
  input: z.infer<typeof userValidator.createUserValidation>["body"]
) => {
  const hash = await bcrypt.hash(input.password, 10);
  return await client.user.create({
    data: {
      ...input,
      password: hash,
    },
  });
};

const update = async (
  userId: string,
  data: z.infer<typeof userValidator.updateUserValidation>
) => {
  await client.user.update({
    where: { id: userId },
    data,
  });
};

const remove = async (userId: string) => {
  await client.user.delete({
    where: { id: userId },
  });
};

const getAll = async () => {
  return await client.user.findMany();
};

/**
 *  This user object should not be returned to the client.
 *  Only for backend usage.
 *
 * @param {Prisma.UserWhereUniqueInput} unique - The unique identifier of the user
 */
const get = async (unique: Prisma.UserWhereUniqueInput) => {
  return await client.user.findUnique({
    where: unique,
  });
};

/**
 * Lightweight version of the user data.
 * Can be returned to the client
 * @param {Prisma.UserWhereUniqueInput} unique - The unique identifier of the user
 */
const getSimple = async (unique: Prisma.UserWhereUniqueInput) => {
  return await client.user.findUnique({
    where: unique,
    select: {
      bio: true,
      firstName: true,
      lastName: true,
      email: true,
      id: true,
      privilege: true,
      lastLogin: true,
    },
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
  });
};

const isCommonPassword = async (password: string) => {
  const filename = path.join(process.cwd(), "assets", "common-passwords.txt");
  const contents = await fs.readFile(filename, "utf-8");
  return contents.includes(password);
};

const userService = {
  create,
  update,
  remove,
  get,
  getSimple,
  getAll,
  getUserProfile,
  isCommonPassword,
};

export default userService;
