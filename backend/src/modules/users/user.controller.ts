import { z } from "zod";
import userService from "./user.service";
import { Request, Response } from "express";
import { userValidator } from "./user.validator";
import { StatusCodes } from "http-status-codes";
import { RequestError } from "../../utils/errors";

const createUser = async (req: Request, res: Response) => {
  const body = req.body as z.infer<
    typeof userValidator.createUserValidation
  >["body"];

  const user = await userService.get({ email: body.email });
  if (user) {
    throw new RequestError(StatusCodes.BAD_REQUEST, "User already exists");
  }

  await userService.create(body);
  res.sendStatus(201);
};

const getUserById = async (req: Request, res: Response) => {
  let userId = req.user!.userId;

  // TODO: Allow fetching other users if the user is admin
  if (userId !== req.params.userId) {
    throw new RequestError(StatusCodes.FORBIDDEN, "Cannot access other users");
  }

  const user = await userService.getSimple({ id: userId });

  res.send(user);
};

const getSelf = async (req: Request, res: Response) => {
  const userId = req.user!.userId;
  const user = await userService.getSimple({ id: userId });
  res.json(user);
};

export const userController = {
  createUser,
  getUserById,
  getSelf,
};
