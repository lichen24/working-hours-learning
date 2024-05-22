// All of the data fetching

// /projects
import { projectsData } from "./dummyData/projects"

export const fetchProjects = async () => {
  console.log("Fetching projects")

  return projectsData
}

// /projects/$projectId

export const getProjectById = async (id: number) => {
  console.log("Fetching project by ID...", id)
  const project = projectsData[id - 1]

  return project
}
