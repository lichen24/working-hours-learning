import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";
import { userController } from "./modules/users/user.controller";
import { userRouter } from "./modules/users/user.routes";
import { exampleRouter } from "./modules/examples/example.routes";
import { authRouter } from "./modules/authentication/auth.routes";
import { projectWeekRouter } from "./modules/projectWeek/projectWeek.routes";
import { projectWorkRouter } from "./modules/projectWeek/projectWork/projectWork.routes";
import { peerAssessmentRouter } from "./modules/peerAssessment/peerAssessment.routes";
import { projectRouter } from "./modules/project/project.routes";

dotenv.config();
const app = express();

app.use(cookieParser());
app.use(
  cors({
    credentials: true,
  })
);
app.use(express.json());

const apiRouter = express.Router();

// Routes go here
apiRouter.use(exampleRouter);

apiRouter.use('/auth', authRouter);
apiRouter.use('/user', userRouter);

apiRouter.use('/project', projectRouter);

apiRouter.use(projectWeekRouter);
apiRouter.use(projectWorkRouter);

apiRouter.use(peerAssessmentRouter);
//

app.use("/api/v1", apiRouter);

const PORT = 3001;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
