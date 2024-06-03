// All of the data fetching

// /projects
// get all projects and data
import { projectsData } from "./dummyData/projects"
export const fetchProjects = async () => {
  console.log("Fetching projects")

  return projectsData
}

// /profiles/$profileId
import { profileData } from "./dummyData/profiles"
export const fetchProfile = async (id: string) => {
  console.log("Fetching profile by ID...", id)
  const profile = profileData.find((profile) => profile.id === id)

  if (profile === undefined) {
    throw new Error("Profile not found")
  }

  console.log("Profile found:", profile)
  return profile
}

// /projects/$projectId
// TODO: delete
export const fetchProjectById = async (id: string) => {
  console.log("Fetching project by ID...", id)
  const project = projectsData.find((project) => project.id === id)

  if (project === undefined) {
    throw new Error("Project not found")
  }

  console.log("Project found:", project)
  return project
}

import {staffsData} from "./dummyData/staffs"
export const fetchStaff = async (id: string) => {
  console.log("Fetching staff by ID...", id)
  const staff = staffsData.find((staff) => staff.id === id)

  if (staff === undefined) {
    throw new Error("Staff not found")
  }

  console.log("Staff found:", staff)
  return staff
}

export const fetchStaff1 = async () => {
  console.log("Fetching staffs")

  return staffsData
}