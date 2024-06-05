import express from "express"
import validator from "../../../middleware/validator"
import { logoController } from "./logo.controller"
import { logoValidator } from "./logo.validator"

export const logoRouter = express.Router()

logoRouter.get(
  "/:projectId",
  validator(logoValidator.getLogoValidator),
  logoController.getProjectLogo
)
