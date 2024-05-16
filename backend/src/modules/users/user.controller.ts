import { z } from "zod";
import userService from "./user.service";
import { Request, Response } from "express"; 
import { userValidation } from "./user.validation";
import { BadRequestError } from "../../utils/errors";

const createUser = async (req: Request, res: Response) => {
  const body = req.body as z.infer<typeof userValidation.createUserValidation>;

  const user = await userService.get({ email: body.email })
  if (user) {
    throw new BadRequestError("User already exists");
  }

  await userService.create(body);
  res.status(201);
}

export const userController = {
  createUser
}