import fs from "node:fs";
import path from "node:path";
import jwt from "jsonwebtoken";
import { NextFunction, Request, Response } from "express";

// Constants
export const JWT_ALG = "RS256";
export const JWT_ISSUER = "project-gate-2.0";
export const JWT_EXPIRE_IN = "1d";

export const JWT_PRIVATE_KEY = fs.readFileSync(
  path.join(process.cwd(), "certs", "JWT_RS256.key")
);
export const JWT_PUBLIC_KEY = fs.readFileSync(
  path.join(process.cwd(), "certs", "JWT_RS256.key.pub")
);

export interface JWTPayload {
  userId: string;
}

declare module 'express' {
  interface Request {
    user?: JWTPayload;
  }
}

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

