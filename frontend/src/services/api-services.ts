import { User } from "../types/auth"
import { Notification } from "../types/notification"
import {
  CompetenceTrack,
  Profile,
  SkillOnUser,
  StudyTrack,
} from "../types/profile"
import { Project } from "../types/project"
import { Staff } from "../types/staff"
import { API } from "./config"

export const fetchProjects = async () => {
  // !DEBUG - Add a delay of 10 seconds
  // await new Promise((resolve) => setTimeout(resolve, 10000))

  const response = await API<Project[]>("/api/v1/project")
    .then(({ data }) => {
      return data
    })
    .catch(() => {
      throw new Error("Failed to fetch projects.")
    })

  return response
}

export const fetchProjectById = async (projectId: string) => {
  const response = await API<Project>(`/api/v1/project/${projectId}`)
    .then(({ data }) => {
      return data
    })
    .catch(() => {
      throw new Error(`Failed to fetch project by project id: ${projectId}`)
    })

  return response
}

export const fetchApplication = async (userId: string) => {
  const response = await API(`/api/v1/application/user/${userId}`)
    .then(({ data }) => {
      return data
    })
    .catch(() => {
      throw new Error(`Failed to fetch applications for user id: ${userId}`)
    })

  return response
}

export const deleteApplication = async (applicationId: string) => {
  const response = await API.delete(`/api/v1/application/${applicationId}`)
    .then(({ data }) => {
      return data
    })
    .catch(() => {
      throw new Error(
        `Failed to fetch applications for user id: ${applicationId}`
      )
    })
  return response
}

export const fetchProfile = async (id: string) => {
  const response = await API<Profile>(`/api/v1/user/${id}`)
    .then(({ data }) => {
      return data
    })
    .catch(() => {
      throw new Error(`Failed to fetch user by id: ${id}`)
    })

  return response
}

export const fetchNotifications = async (): Promise<Notification[]> => {
  const response = await API<Notification[]>("/api/v1/notifications")
    .then(({ data }) => {
      return data
    })
    .catch(() => {
      throw new Error("Failed to fetch notifications.")
    })

  return response
}

export const fetchCurrentProjects = async () => {
  const response = await API<Project[]>("/api/v1/project/user/student")
    .then(({ data }) => {
      return data
    })
    .catch(() => {
      throw new Error("Failed to fetch current projects.")
    })

  return response
}

export const fetchStaff = async () => {
  const response = await API<Staff>("/api/v1/personnel")
    .then(({ data }) => {
      return data
    })
    .catch(() => {
      throw new Error("Failed to fetch staff.")
    })

  return response
}

export const login = async (email: string, password: string) => {
  await API.post("/api/v1/auth/login", {
    email,
    password,
  }).catch(() => {
    console.error("Failed to login")
    return null
  })

  const response = await heartbeat()
  return response
}

export const logout = async () => {
  await API.delete<boolean>("/api/v1/auth/logout").catch(() => {
    console.error("Failed to logout")
  })
}

export const heartbeat = async () => {
  const response = await API<User>("/api/v1/auth/heartbeat")
    .then(({ data }) => {
      return data
    })
    .catch(() => {
      console.error("Failed to get heartbeat")
      return null
    })

  return response
}

export const fetchCompetenceTracks = async () => {
  const response = await API<CompetenceTrack[]>("/api/v1/competence-tracks")
    .then(({ data }) => {
      return data
    })
    .catch(() => {
      throw new Error("Failed to fetch competence tracks.")
    })

  return response
}

export const fetchStudyTracks = async () => {
  const response = await API<StudyTrack[]>("/api/v1/study-tracks")
    .then(({ data }) => {
      return data
    })
    .catch(() => {
      throw new Error("Failed to fetch study tracks.")
    })

  return response
}

export const fetchSkills = async () => {
  const response = await API<SkillOnUser[]>("/api/v1/skills")
    .then(({ data }) => {
      return data
    })
    .catch(() => {
      throw new Error("Failed to fetch skills.")
    })

  return response
}
