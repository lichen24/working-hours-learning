import { useEffect, useState, useMemo } from "react"
import { userServices } from "@/services/API/user"
import { applicationServices } from "@/services/API/application"
import { projectServices } from "@/services/API/project"
import { courseServices } from "@/services/API/course"
import { Profile } from "@/types/profile"

export const useResourcesData = () => {
  const [profiles, setProfiles] = useState<Profile[]>([])
  const [applications, setApplications] = useState<any[]>([])
  const [projects, setProjects] = useState<any[]>([])
  const [courses, setCourses] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const profilesData = await userServices.getProfiles()
        const appsData = await applicationServices.getApplications()
        const projectData = await projectServices.getProjects()
        const coursesData = await courseServices.getAllCourses()
        setProfiles(profilesData)
        setApplications(appsData)
        setProjects(projectData)
        setCourses(coursesData)
      } catch (error) {
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  const courseMap = useMemo(() => {
    const map: Record<string, string> = {}
    courses.forEach((course) => {
      map[course.id] = course.name
    })
    return map
  }, [courses])

  const mergedApplicants = useMemo(() => {
    return profiles.map((profile) => {
      const apps = applications
        .filter((app) => app.applicantId === profile.id)
        .sort((a, b) => a.priority - b.priority)
      return {
        ...profile,
        course:
          profile.coursesOnStudent && profile.coursesOnStudent.length > 0
            ? courseMap[profile.coursesOnStudent[0].course.id]
            : "Not on a course",
        primary: apps[0] ? "1" : "N/A",
        secondary: apps[1] ? "2" : "N/A",
        tertiary: apps[2] ? "3" : "N/A",
        project1: apps[0]?.projectId || "N/A",
        project2: apps[1]?.projectId || "N/A",
        project3: apps[2]?.projectId || "N/A",
        appliedAt: apps[0] ? new Date(apps[0].appliedAt) : undefined,
      }
    })
  }, [profiles, applications, courseMap])

  return { loading, mergedApplicants }
}
