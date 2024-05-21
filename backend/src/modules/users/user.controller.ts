import { Request, Response } from "express";
import { StatusCodes } from "http-status-codes";
import { z } from "zod";
import { RequestError } from "../../utils/errors";
import userService from "./user.service";
import { userValidator } from "./user.validator";

const createUser = async (req: Request, res: Response) => {
  const body = req.body as z.infer<
    typeof userValidator.createUserValidation
  >["body"];

  if (!userService.isCommonPassword(body.password)) {
    throw new RequestError(StatusCodes.BAD_REQUEST, "Password is too common");
  }

  const user = await userService.get({ email: body.email });
  if (user) {
    throw new RequestError(StatusCodes.BAD_REQUEST, "User already exists");
  }

  await userService.create(body);
  res.sendStatus(201);
};

const getUser = async (req: Request, res: Response) => {
  const query = req.query as z.infer<
    typeof userValidator.getUserValidation
  >["query"];
  const params = req.params as z.infer<
    typeof userValidator.getUserValidation
  >["params"];

  const userId = params.userId ?? req.user!.userId;

  if (query.type === "FULL") {
    const user = await userService.getUserProfile({
      id: userId,
    });
    res.json(user);
    return;
  }

  const user = await userService.getSimple({ id: userId });
  res.json(user);
};

export const userController = {
  createUser,
  getUser,
};
