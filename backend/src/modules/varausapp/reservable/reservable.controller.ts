import { Request, Response } from "express"
import { StatusCodes } from "http-status-codes"
import { z } from "zod"
import { reservableService } from "./reservable.service"
import { reservableValidator } from "./reservable.validator"

const getAll = async (req: Request, res: Response) => {
  const { type } = req.query as z.infer<
    typeof reservableValidator.getAllReservableValidator
  >["query"]

  const reservables = await reservableService.getAll(type)

  // Sort by the last number in the name,
  // so that the reservables are in order
  const sorted = reservables.sort((a, b) => {
    const aSplit = a.name.split(" ")
    const bSplit = b.name.split(" ")

    const lastA = aSplit[aSplit.length - 1]
    const lastB = bSplit[bSplit.length - 1]

    return Number(lastA) - Number(lastB)
  })

  res.status(StatusCodes.OK).json(sorted)
}

const getAllNotReserved = async (req: Request, res: Response) => {
  const { type } = req.query as z.infer<
    typeof reservableValidator.getAllReservableValidator
  >["query"]

  const reservableItems = await reservableService.getAllNotReserved(type)

  res.status(StatusCodes.OK).json(reservableItems)
}

const getById = async (req: Request, res: Response) => {
  const { reservableId } = req.params as z.infer<
    typeof reservableValidator.getReservableValidator
  >["params"]

  const reservable = await reservableService.getById({ id: reservableId })

  res.status(StatusCodes.OK).json(reservable)
}

const create = async (req: Request, res: Response) => {
  const body = req.body as z.infer<
    typeof reservableValidator.createReservableValidator
  >["body"]

  await reservableService.create(body)

  res.sendStatus(StatusCodes.CREATED)
}

const updateById = async (req: Request, res: Response) => {
  const { reservableId } = req.params as z.infer<
    typeof reservableValidator.updateReservableValidator
  >["params"]

  const body = req.body as z.infer<
    typeof reservableValidator.updateReservableValidator
  >["body"]

  const reservable = await reservableService.update({ id: reservableId }, body)

  res.status(StatusCodes.OK).json(reservable)
}

const deleteById = async (req: Request, res: Response) => {
  const { reservableId } = req.params as z.infer<
    typeof reservableValidator.getReservableValidator
  >["params"]

  await reservableService.remove({ id: reservableId })

  res.sendStatus(StatusCodes.NO_CONTENT)
}

export const reservableController = {
  create,
  updateById,
  deleteById,
  getAll,
  getAllNotReserved,
  getById,
}
