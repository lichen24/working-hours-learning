import { StatusCodes } from "http-status-codes";
import { RequestError } from "../../utils/errors";
import userService from "../users/user.service";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import {
  JWT_ALG,
  JWT_EXPIRE_IN,
  JWT_ISSUER,
  JWT_PRIVATE_KEY,
} from "../../utils/jwt";

interface JWTPayload {
  userId: string;
}

const login = async (email: string, password: string) => {
  const user = await userService.get({ email });

  if (!user) {
    throw new RequestError(StatusCodes.NOT_FOUND, "User not found");
  }

  if (!user.isEmailConfirmed) {
    throw new RequestError(StatusCodes.FORBIDDEN, "Email not confirmed");
  }

  const passwordIsCorrect = await bcrypt.compare(password, user.password);

  if (!passwordIsCorrect) {
    throw new RequestError(StatusCodes.UNAUTHORIZED, "Invalid password");
  }

  const token = createAccessToken({ userId: user.id });
  return token;
};

const createAccessToken = (payload: JWTPayload) => {
  return jwt.sign(payload, JWT_PRIVATE_KEY, {
    algorithm: JWT_ALG,
    issuer: JWT_ISSUER,
    expiresIn: JWT_EXPIRE_IN,
  });
};

export const authService = {
  login,
};
