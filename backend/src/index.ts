import cookieParser from "cookie-parser"
import cors from "cors"
import dotenv from "dotenv"
import express from "express"
import errorHandler from "./middleware/error-handler"
import prismaErrorHandler from "./middleware/prisma-error-handler"
import requestLogger from "./middleware/request-logger"
import unknownEndpoint from "./middleware/unknown-endpoint"
import { applicationRouter } from "./modules/application/application.routes"
import { authRouter } from "./modules/auth/auth.routes"
import { competenceTrackRouter } from "./modules/competence-track/competence-track.routes"
import { courseRouter } from "./modules/course/course.routes"
import { eventRouter } from "./modules/event/event.routes"
import { languageRouter } from "./modules/language/language.routes"
import { notesRouter } from "./modules/note/note.routes"
import { notificationRouter } from "./modules/notification/notification.routes"
import { projectRouter } from "./modules/project/project.routes"
import { roleRouter } from "./modules/role/role.routes"
import { skillRouter } from "./modules/skill/skill.routes"
import { staffRouter } from "./modules/staff/staff.routes"
import { statisticsRouter } from "./modules/statistics/statistics.router"
import { studyTrackRouter } from "./modules/study-track/study-track.routes"
import { userRouter } from "./modules/user/user.routes"
import { varausAppRouter } from "./modules/varausapp/varausapp.routes"
import { queryParser } from "./utils/query-parser"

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
app.set("query parser", queryParser)
app.use(requestLogger)

const apiRouter = express.Router()

// Routes go here
apiRouter.use("/course", courseRouter)
apiRouter.use("/language", languageRouter)
apiRouter.use("/auth", authRouter)
apiRouter.use("/user", userRouter)
apiRouter.use("/project", projectRouter)
apiRouter.use("/application", applicationRouter)
apiRouter.use("/skill", skillRouter)
apiRouter.use("/statistics", statisticsRouter)
apiRouter.use("/study-track", studyTrackRouter)
apiRouter.use("/competence-track", competenceTrackRouter)
apiRouter.use("/event", eventRouter)
apiRouter.use("/notification", notificationRouter)
apiRouter.use("/staff", staffRouter)
apiRouter.use("/role", roleRouter)
apiRouter.use("/note", notesRouter)

apiRouter.use("/varausapp", varausAppRouter)

apiRouter.use(prismaErrorHandler)

app.use("/api/v1", apiRouter)
app.use(unknownEndpoint)
app.use(errorHandler)

const PORT = 3001
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})
