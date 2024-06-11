import axios from "axios"

import { ProjectProps } from "../types/ProjectProps"
import { ProfileProps } from "../types/ProfileProps"

// TODO: use .env variables in place of hardcoded URL's

export const fetchProjects = async () => {
  const response: ProjectProps[] = await axios(
    "http://localhost:3001/api/v1/project"
  )
    .then(({ data }) => {
      return data
    })
    .catch(() => {
      throw new Error("Failed to fetch projects.")
    })

  return response
}

export const fetchProjectById = async (id: string) => {
  const response: ProjectProps = await axios(
    `http://localhost:3001/api/v1/project/${id}`
  )
    .then(({ data }) => {
      return data
    })
    .catch(() => {
      throw new Error(`Failed to fetch project by id: ${id}`)
    })

  return response
}

export const fetchProfile = async (id: string) => {
  const response: ProfileProps = await axios(
    `http://localhost:3001/api/v1/user/${id}`
  )
    .then(({ data }) => {
      return data
    })
    .catch(() => {
      throw new Error(`Failed to fetch user by id: ${id}`)
    })

  return response
}
