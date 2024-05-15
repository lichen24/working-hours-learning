import express from "express";
import { exampleController } from "./example.controller";
import validator from "../../middleware/validator";
import { exampleIdSchema } from "./example.validation";

const router = express.Router();

// GET /examples
router.get("/", (req, res) => {
  res.send("Hello from examples route!");
});


router.get("/", exampleController.listExamplesRoute)
router.get("/:id", validator(exampleIdSchema), exampleController.listOneExampleRoute)

export default router;