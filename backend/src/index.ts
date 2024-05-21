import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";
import { userRouter } from "./modules/users/user.routes";
import { exampleRouter } from "./modules/examples/example.routes";
import { authRouter } from "./modules/authentication/auth.routes";
import { projectWeekRouter } from "./modules/projectWeek/projectWeek.routes";
import { projectWorkRouter } from "./modules/projectWeek/projectWork/projectWork.routes";
import { playbookRouter } from "./modules/playbook/playbook.routes";
import { peerAssessmentRouter } from "./modules/peerAssessment/peerAssessment.routes";
import { projectRouter } from "./modules/project/project.routes";
import { applicationRouter } from "./modules/application/application.routes";
import { skillRouter } from "./modules/skill/skill.routes";
import { studyTrackRouter } from "./modules/studyTrack/studyTrack.routes";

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

apiRouter.use(authRouter);
apiRouter.use(userRouter);

apiRouter.use(projectWeekRouter);
apiRouter.use(projectWorkRouter);
apiRouter.use(playbookRouter);
apiRouter.use('/auth', authRouter);
apiRouter.use('/user', userRouter);

apiRouter.use('/project', projectRouter);
apiRouter.use('/application', applicationRouter);
apiRouter.use('/skill', skillRouter);
apiRouter.use('/study-track', studyTrackRouter);

apiRouter.use(projectWeekRouter);
apiRouter.use(projectWorkRouter);

apiRouter.use(peerAssessmentRouter);
//

app.use("/api/v1", apiRouter);

const PORT = 3001;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
