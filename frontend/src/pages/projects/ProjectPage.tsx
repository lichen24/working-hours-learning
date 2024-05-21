import PageContainer from "../../components/PageContainer"
import { Route } from "../../routes/projects/$projectId"

export default function ProjectPage() {
  const params = Route.useParams()
  console.log(params)
  return <PageContainer>Project.id = {params.projectId}</PageContainer>
}
