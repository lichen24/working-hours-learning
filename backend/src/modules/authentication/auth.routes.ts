import express from "express";
import { authController } from "./auth.controller";
import { authMiddleware } from "../../middleware/auth";

const router = express.Router();

router.get(
  "/heartbeat",
  authMiddleware.verifyAndContinue,
  authController.heartbeatRoute
);

export default router;
