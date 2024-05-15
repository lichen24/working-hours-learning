import { Prisma } from "@prisma/client";
import client from "../../db/prisma";

const update = async (userId: string, data: Prisma.UserUpdateInput) => {
  await client.user.update({
    where: { id: userId },
    data,
  });
};

const remove = async (userId: string) => {
  await client.user.delete({
    where: { id: userId },
  })
};

const getById = async (userId: string) => {
  return await client.user.findUnique({
    where: { id: userId },
  })
};

const getAll = async () => {
  return await client.user.findMany();
};

const userService = {
  update,
  remove,
  getById,
  getAll,
};

export default userService;
