import { Prisma, ReservableType } from "@prisma/client"
import { StatusCodes } from "http-status-codes"
import { client } from "../../../db/prisma"
import { RequestError } from "../../../utils/errors"

const getAll = async (reservableType?: ReservableType) => {
  return await client.reservable.findMany({
    where: { type: reservableType },
  })
}

const getById = async (unique: Prisma.ReservableWhereUniqueInput) => {
  const existingReservable = await client.reservable.findUnique({
    where: unique,
  })

  if (!existingReservable) {
    throw new RequestError(StatusCodes.NOT_FOUND, "Reservable not found")
  }

  return existingReservable
}

const create = async (input: Prisma.ReservableCreateInput) => {
  const existingReservable = await client.reservable.findFirst({
    where: { name: input.name },
  })

  if (existingReservable) {
    throw new RequestError(
      StatusCodes.CONFLICT,
      "Reservable name already in use"
    )
  }

  return await client.reservable.create({ data: input })
}

const update = async (
  unique: Prisma.ReservableWhereUniqueInput,
  input: Prisma.ReservableUpdateInput
) => {
  const existingReservable = await client.reservable.findUnique({
    where: unique,
  })

  if (!existingReservable) {
    throw new RequestError(StatusCodes.NOT_FOUND, "Reservable not found")
  }

  return await client.reservable.update({
    where: unique,
    data: input,
  })
}

const remove = async (unique: Prisma.ReservableWhereUniqueInput) => {
  const existingReservable = await client.reservable.findUnique({
    where: unique,
  })

  if (!existingReservable) {
    throw new RequestError(StatusCodes.NOT_FOUND, "Reservable not found")
  }

  await client.reservable.delete({
    where: unique,
  })
}

export const reservableService = {
  create,
  update,
  remove,
  getAll,
  getById,
}
