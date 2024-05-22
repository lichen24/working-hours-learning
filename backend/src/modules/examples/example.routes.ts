import express from "express";
import { exampleController } from "./example.controller";
import validator from "../../middleware/validator";
import { exampleIdSchema } from "./example.validation";

export const exampleRouter = express.Router();

// exampleRouter.get("/", (req, res) => {
//   res.send("Hello from examples route!");
// });

exampleRouter.get("/", exampleController.listExamplesRoute);

// exampleRouter.get(
//   "/:id",
//   validator(exampleIdSchema),
//   exampleController.listOneExampleRoute
// );
