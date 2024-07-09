import { Prisma, ReservableType } from "@prisma/client"
import { StatusCodes } from "http-status-codes"
import client from "../../../db/prisma"
import { RequestError } from "../../../utils/errors"

const create = async (input: Prisma.ReservableCreateInput) => {
  const existingReservable = await client.reservable.findFirst({
    where: { name: input.name },
  })
  
  if (existingReservable) {
    throw new RequestError(
      StatusCodes.BAD_REQUEST,
      "There is a reservable with that name already!"
    )
  }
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

const getAll = async (reservableType?: ReservableType) => {
  return await client.reservable.findMany({
    where: { type: reservableType },
  })
}

const getById = async (id: string) => {
  return await client.reservable.findUnique({
    where: { id },
  })
}

export const reservableService = {
  create,
  update,
  remove,
  getAll,
  getById,
}
