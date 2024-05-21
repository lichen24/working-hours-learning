// All of the data fetching

// /projects
import { projectsData } from "./dummyData/projects"

export const fetchProjects = async () => {
  console.log("Fetching projects")
  return projectsData
}

// /projects/$projectId
import { projectGate2 } from "./dummyData/projectGate20"

export const fetchProject = async (projectId: number) => {
  console.log("Fetching project: ", projectId)
  if (projectId === 1) {
    return projectGate2
  } else {
    return null
  }
}
