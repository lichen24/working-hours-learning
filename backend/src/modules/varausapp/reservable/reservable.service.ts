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

/**
 * Function to update a reservable by its ID
 *
 * @param unique - ID of the reservable
 * @param input - Data for the fields that is updated
 * @returns - Updated reservable object
 */
const update = async (
  unique: Prisma.ReservableWhereUniqueInput,
  input: Prisma.ReservableUpdateInput
) => {
  const existingReservable = await client.reservable.findUnique({
    where: unique,
  })

  if (!existingReservable) {
    throw new RequestError(
      StatusCodes.NOT_FOUND,
      "Reservable with that ID not found!"
    )
  }

  return await client.reservable.update({
    where: unique,
    data: input,
  })
}

/**
 * Function to delete a reservable by its ID
 *
 * @param unique - ID of the reservable
 */
const remove = async (unique: Prisma.ReservableWhereUniqueInput) => {
  const existingReservable = await client.reservable.findUnique({
    where: unique,
  })

  if (!existingReservable) {
    throw new RequestError(
      StatusCodes.NOT_FOUND,
      "Reservable with that ID not found!"
    )
  }

  await client.reservable.delete({
    where: unique,
  })
}

/**
 * Function to get all reservables
 *
 * @param reservableType
 * @returns - An array of reservable objects
 */
const getAll = async (reservableType?: ReservableType) => {
  return await client.reservable.findMany({
    where: { type: reservableType },
  })
}

/**
 * Function to get reservable by its ID
 *
 * @param unique - ID of the reservable
 * @returns - A reservable object
 */
const getById = async (unique: Prisma.ReservableWhereUniqueInput) => {
  const existingReservable = await client.reservable.findUnique({
    where: unique,
  })

  if (!existingReservable) {
    throw new RequestError(
      StatusCodes.NOT_FOUND,
      "Reservable with that ID not found!"
    )
  }
  return existingReservable
}

export const reservableService = {
  create,
  update,
  remove,
  getAll,
  getById,
}
