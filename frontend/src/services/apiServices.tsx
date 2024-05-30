// All of the data fetching

// /projects
// get all projects and data
import { projectsData } from "./dummyData/projects"
export const fetchProjects = async () => {
  console.log("Fetching projects")

  return projectsData
}

// /projects/$projectId
// TODO: delete
export const fetchProjectById = async (id: number) => {
  console.log("Fetching project by ID...", id)
  const project = projectsData[id - 1]

  if (project === undefined) {
    throw new Error("Project not found")
  }

  console.log("Project found:", project)
  return project
}

// /profiles/$profileId
import { profileData } from "./dummyData/profiles"
export const fetchProfile = async (id: string) => {
  console.log("Fetching profile by ID...", id)
  const profile = profileData.find((profile) => profile.id === Number(id))

  if (profile === undefined) {
    throw new Error("Profile not found")
  }

  console.log("Profile found:", profile)
  return profile
}

// /profiles/$profileId/projectHistory
import { projectHistory } from "./dummyData/projectHistory"
export const fetchProjectHistory = async (id: string) => {
  console.log("Fetching project history by ID...", id)

  return projectHistory
}

// /profiles/$profileId/currentProjects
import { currentProjects } from "./dummyData/currentProjects"
export const fetchCurrentProjects = async (id: string) => {
  console.log("Fetching current projects by ID...", id)

  return currentProjects
}

// /profiles/$profileId/openApplications
import { openApplications } from "./dummyData/openApplications"
export const fetchOpenApplications = async (id: string) => {
  console.log("Fetching open applications by ID...", id)

  return openApplications
}
