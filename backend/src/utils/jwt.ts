import { Privilege } from "@prisma/client"
import fs from "node:fs"
import path from "node:path"

// Constants
export const JWT_ALG = "RS256"
export const JWT_ISSUER = "project-gate-2.0"
export const JWT_EXPIRE_IN = "2h"
export const JWT_EXPIRES_IN_MS = 7200000

export const JWT_PRIVATE_KEY = fs.readFileSync(
  path.join(process.cwd(), "certs", "JWT_RS256.key")
)
export const JWT_PUBLIC_KEY = fs.readFileSync(
  path.join(process.cwd(), "certs", "JWT_RS256.key.pub")
)

export interface JWTPayload {
  userId: string
  privilege: Privilege
}

declare module "express" {
  interface Request {
    user?: JWTPayload
  }
}
