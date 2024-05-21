import { Prisma } from "@prisma/client";
import bcrypt from "bcrypt";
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

const get = async (unique: Prisma.UserWhereUniqueInput) => {
  return await client.user.findUnique({
    where: unique,
  });
};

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

const getAll = async () => {
  return await client.user.findMany();
};

const userService = {
  create,
  update,
  remove,
  get,
  getSimple,
  getAll,
};

export default userService;
