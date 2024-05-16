
import jwt from "jsonwebtoken";
import { NextFunction, Request, Response } from "express";
import { JWTPayload, JWT_ALG, JWT_ISSUER, JWT_PUBLIC_KEY } from "../utils/jwt";

/**
 * Verifies the access token and, if the token is valid, adds the authenticated
 * user to the request (req.user).
 *
 * If verification fails, continue handling the request without the req.user having been set.
 */
function verifyAndContinue(
  req: Request,
  res: Response,
  next: NextFunction
) {
  const token = req.cookies["auth-token"];

  if (!token) {
    return next();
  }

  jwt.verify(
    token,
    JWT_PUBLIC_KEY,
    { algorithms: [JWT_ALG], issuer: JWT_ISSUER },
    (err, decoded) => {
      if (err || !decoded) {
        return next();
      }
      req.user = decoded as JWTPayload;
      next();
    }
  );
}

export const authMiddleware = {
  verifyAndContinue,
};

