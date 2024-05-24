// All of the data fetching

// /projects
import { projectsData } from "./dummyData/projects"

export const fetchProjects = async () => {
  console.log("Fetching projects")

  return projectsData
}

// /projects/$projectId
// TODO: if the project is not found
export const fetchProjectById = async (id: number) => {
  console.log("Fetching project by ID...", id)
  const project = projectsData[id - 1]
  console.log("Project found:", project)

  if (project === undefined) {
    throw new Error("Project not found")
  }
  return project
}
