import { Request, Response } from "express"
import { StatusCodes } from "http-status-codes"
import { z } from "zod"
import { RequestError } from "../../utils/errors"
import userService from "../users/user.service"
import { reservableService } from "./reservable.service"
import { reservableValidator } from "./reservable.validator"

const createReservable = async (req: Request, res: Response) => {
  const user = await userService.get({ id: req.user?.userId })

  if (!user || user.privilege !== "STUDENT") {
    throw new RequestError(StatusCodes.FORBIDDEN, "you are not authorized")
  }

  const computer = await reservableService.create(req.body)
  res.json(computer)
}

const updateReservable = async (
  req: Request<
    z.infer<typeof reservableValidator.updateReservableValidator>["params"]
  >,
  res: Response
) => {
  const user = await userService.get({ id: req.user?.userId })

  if (!user || user.privilege !== "STUDENT") {
    throw new RequestError(StatusCodes.FORBIDDEN, "you are not authorized")
  }

  const reservable = await reservableService.update(
    { id: req.params.reservableId },
    req.body
  )

  res.json(reservable)
}

const deleteReservable = async (req: Request, res: Response) => {
  const user = await userService.get({ id: req.user?.userId })

  if (!user || user.privilege !== "STUDENT") {
    throw new RequestError(StatusCodes.FORBIDDEN, "you are not authorized")
  }

  await reservableService.remove(req.params.reservableId)
  res.sendStatus(StatusCodes.OK)
}

const getReservable = async (req: Request, res: Response) => {
  const reservable = await reservableService.getById(req.params.reservableId)
  res.json(reservable)
}

const getAllReservables = async (req: Request, res: Response) => {
  const { reservationType } = req.query as z.infer<
    typeof reservableValidator.getAllReservableValidator
  >["query"]
  const reservables = await reservableService.getAll(reservationType)
  res.json(reservables)
}
export const reservableController = {
  createReservable,
  updateReservable,
  deleteReservable,
  getReservable,
  getAllReservables,
}
