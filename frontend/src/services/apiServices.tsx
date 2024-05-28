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

// /profiles/$profileId
import { profileData } from "./dummyData/profiles"
export const fetchProfile = async (id: string) => {
  console.log("Fetching profile by ID...", id)
  const profile = profileData.find((profile) => profile.id === Number(id))
  console.log("Profile found:", profile)

  if (profile === undefined) {
    throw new Error("Profile not found")
  }
  return profile
}
