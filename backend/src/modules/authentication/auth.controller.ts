import { Request, Response } from "express";
import { authService } from "./auth.service";
import { RequestError } from "../../utils/errors";
import { StatusCodes } from "http-status-codes";
import { JWT_EXPIRES_IN_MS } from "../../utils/jwt";

const loginRoute = async (req: Request, res: Response) => {
  if (!req.body.email || !req.body.password) {
    throw new RequestError(
      StatusCodes.BAD_REQUEST,
      "Email and password are required"
    );
  }

  const token = await authService.login(req.body.email, req.body.password);

  res
    .cookie("auth-token", token, {
      httpOnly: true,
      maxAge: JWT_EXPIRES_IN_MS,
    })
    .sendStatus(200);
};

const heartbeatRoute = async (req: Request, res: Response) => {
  res.status(200).send({ userId: req.user!.userId });
};

export const authController = {
  loginRoute,
  heartbeatRoute,
};
