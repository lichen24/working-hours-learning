import express from "express";
import { authController } from "./auth.controller";
import { authMiddleware } from "../../middleware/auth";

export const authRouter = express.Router();

authRouter.get(
  "/heartbeat",
  authMiddleware.verifyAndContinue,
  authController.heartbeatRoute
);
