import { Error } from "@/components/error"
import { Loading } from "@/components/loading"
import { competenceTrackAPI } from "@/services/API/competence-track"
import { courseAPI } from "@/services/API/course"
import { studyTrackAPI } from "@/services/API/study-track"
import { createFileRoute, redirect } from "@tanstack/react-router"
import { Register } from "../pages/register/register"

export const Route = createFileRoute("/register")({
  beforeLoad: ({ context }) => {
    const user = context.auth.user

    if (user) throw redirect({ to: "/" })
  },
  loader: async () => {
    const [competenceTracks, studyTracks, coursesResponse] = await Promise.all([
      competenceTrackAPI.getAll(),
      studyTrackAPI.getAll(),
      courseAPI.getAll(),
    ])
    return { competenceTracks, studyTracks, coursesResponse }
  },
  errorComponent: Error,
  pendingComponent: Loading,
  component: Register,
})
