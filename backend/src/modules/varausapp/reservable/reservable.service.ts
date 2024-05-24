import { Prisma, ReservableType } from "@prisma/client"
import client from "../../../db/prisma"

const create = async (input: Prisma.ReservableCreateInput) => {
  return await client.reservable.create({ data: input })
}

const update = async (
  unique: Prisma.ReservableWhereUniqueInput,
  update: Prisma.ReservableCreateInput
) => {
  return await client.reservable.update({
    where: unique,
    data: update,
  })
}

const remove = async (id: string) => {
  await client.reservable.delete({
    where: { id },
  })
}

const getById = async (id: string) => {
  return await client.reservable.findUnique({
    where: { id },
  })
}

const getAll = async (reservableType?: ReservableType) => {
  let query: Prisma.ReservableWhereInput = {}

  if (reservableType) {
    query.type = reservableType
  }

  return await client.reservable.findMany({
    where: { type: reservableType },
  })
}

export const reservableService = {
  create,
  update,
  remove,
  getById,
  getAll,
}
