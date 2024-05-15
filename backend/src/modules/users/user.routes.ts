import express from "express";
import validator from "../../middleware/validator";
import { userValidation } from "./user.validation";
import { userController } from "./user.controller";

const router = express.Router();

router.post("/", validator(userValidation.createUserValidation), userController.createUser)

export default router;