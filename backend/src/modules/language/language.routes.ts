import express from "express"
import { authMiddleware } from "../../middleware/auth"
import { languageController } from "./language.controller"

export const languageRouter = express.Router()

languageRouter.get(
  "/",
  authMiddleware.verifyOrThrow,
  languageController.getAllLanguages
)
