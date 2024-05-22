import { logoController } from "./logo.controller";
import express from "express";

export const logoRouter = express.Router();

logoRouter.get("/:logoId(^[0-9]{19}$)", logoController.getProjectLogo);
