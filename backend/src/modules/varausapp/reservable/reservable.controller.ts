import { Request, Response } from "express"
import { StatusCodes } from "http-status-codes"
import { z } from "zod"
import { RequestError } from "../../../utils/errors"
import { reservableService } from "./reservable.service"
import { reservableValidator } from "./reservable.validator"

/**
 * Function to create a new reservable
 *
 * Responds with CREATED(201)
 */
const createReservable = async (req: Request, res: Response) => {
  const body = req.body as z.infer<
    typeof reservableValidator.createReservableValidator
  >["body"]

  await reservableService.create(body)
  res.sendStatus(StatusCodes.CREATED)
}

/**
 * Function to update a reservable
 * Takes reservable's ID from URL parameters
 *
 * Responds with OK(200) and a json which has the updated reservable object
 */
const updateReservable = async (req: Request, res: Response) => {
  const { reservableId } = req.params as z.infer<
    typeof reservableValidator.updateReservableValidator
  >["params"]
  const body = req.body as z.infer<
    typeof reservableValidator.updateReservableValidator
  >["body"]

  const reservable = await reservableService.update({ id: reservableId }, body)
  res.status(StatusCodes.OK).json(reservable)
}

/**
 * Function to delete a reservable by its ID
 * Takes reservable's ID from URL parameters
 *
 * Responds with OK(200)
 */
const deleteReservable = async (req: Request, res: Response) => {
  const { reservableId } = req.params as z.infer<
    typeof reservableValidator.getReservableValidator
  >["params"]

  await reservableService.remove({ id: reservableId })
  res.sendStatus(StatusCodes.OK)
}

/**
 * Function to get all reservables
 * Takes type(Computer, meeting space, item) as a query from URL
 *
 * Responds with OK(200) and a json which has an array of reservable objects
 */
const getAllReservables = async (req: Request, res: Response) => {
  const { type } = req.query as z.infer<
    typeof reservableValidator.getAllReservableValidator
  >["query"]
  const reservables = await reservableService.getAll(type)

  /**
   * Sorts by the last number in the name, so that the reservables are in order
   *
   * For example, if the names are "Computer 1", "Computer 2", "Computer 3", the order will be
   * "Computer 1", "Computer 2", "Computer 3"
   *
   * TODO: Don't blindly assume that the last word is a number, add validation
   */
  const sorted = reservables.sort((a, b) => {
    const aSplit = a.name.split(" ")
    const bSplit = b.name.split(" ")

    const lastA = aSplit[aSplit.length - 1]
    const lastB = bSplit[bSplit.length - 1]

    return Number(lastA) - Number(lastB)
  })

  res.status(StatusCodes.OK).json(sorted)
}

/**
 * Function to get a reservable by its ID
 * Takes reservable's ID from URL parameters
 * 
 * Responds with OK(200) and a json which has a reservable object
 */
const getReservable = async (req: Request, res: Response) => {
  const reservable = await reservableService.getById(req.params.reservableId)

  if (!reservable) {
    throw new RequestError(StatusCodes.NOT_FOUND, "Reservable not found")
  }

  res.json(reservable)
}

export const reservableController = {
  createReservable,
  updateReservable,
  deleteReservable,
  getAllReservables,
  getReservable,
}
