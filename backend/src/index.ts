import cookieParser from "cookie-parser"
import cors from "cors"
import dotenv from "dotenv"
import express from "express"
import errorHandler from "./middleware/error-handler"
import prismaErrorHandler from "./middleware/prisma-error-handler"
import requestLogger from "./middleware/request-logger"
import unknownEndpoint from "./middleware/unknown-endpoint"
import { applicationRouter } from "./modules/application/application.routes"
import { authRouter } from "./modules/authentication/auth.routes"
import { competenceTrackRouter } from "./modules/competence-track/competence-track.routes"
import { courseRouter } from "./modules/course/course.routes"
import { eventRouter } from "./modules/events/event.routes"
import { notesRouter } from "./modules/notes/notes.routes"
import { notificationRouter } from "./modules/notifications/notification.routes"
import { personnelRouter } from "./modules/personnel/personnel.routes"
import { projectRouter } from "./modules/project/project.routes"
import { roleRouter } from "./modules/role/role.routes"
import { skillRouter } from "./modules/skill/skill.routes"
import { studyTrackRouter } from "./modules/study-track/study-track.routes"
import { userRouter } from "./modules/users/user.routes"
import { varausAppRouter } from "./modules/varausapp/varausapp.routes"

dotenv.config()
const app = express()

app.use(cookieParser())
app.use(
  cors({
    credentials: true,
    origin: ["http://localhost:3000", "http://localhost:5173"],
  })
)
app.use(express.json())
app.use(requestLogger)

const apiRouter = express.Router()

// Routes go here
apiRouter.use("/course", courseRouter)
apiRouter.use("/auth", authRouter)
apiRouter.use("/user", userRouter)
apiRouter.use("/project", projectRouter)
apiRouter.use("/application", applicationRouter)
apiRouter.use("/skills", skillRouter)
apiRouter.use("/study-tracks", studyTrackRouter)
apiRouter.use("/competence-tracks", competenceTrackRouter)
apiRouter.use("/events", eventRouter)
apiRouter.use("/notifications", notificationRouter)
apiRouter.use("/personnel", personnelRouter)
apiRouter.use("/role", roleRouter)
apiRouter.use("/notes", notesRouter)

apiRouter.use("/varausapp", varausAppRouter)

apiRouter.use(prismaErrorHandler)

//
app.use("/api/v1", apiRouter)
app.use(unknownEndpoint)
app.use(errorHandler)

const PORT = 3001
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})
