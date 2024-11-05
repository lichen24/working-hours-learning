import React, { useEffect, useState } from "react"
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink } from "@chakra-ui/react"
import { useLocation } from "@tanstack/react-router"
import { fetchProjects } from "../services/api-services"

export const Breadcrumbs: React.FC = () => {
  const location = useLocation()
  const [projects, setProjects] = useState<{ id: string; name: string }[]>([])
  const pathSegments = location.pathname.split("/").filter(Boolean)

  useEffect(() => {
    const loadProjects = async () => {
      try {
        const fetchedProjects = await fetchProjects()
        setProjects(fetchedProjects)
      } catch (error) {
        console.error("Failed to fetch projects:", error)
      }
    }

    loadProjects()
  }, [])

  const getProjectNameById = (id: string) => {
    const project = projects.find((project) => project.id === id)
    return project ? project.name : null
  }
  const lastSegments = pathSegments.slice(-2)

  return (
    <Breadcrumb separator=">" aria-label="breadcrumb">
      {lastSegments.map((segment, index) => {
        const path = "/" + pathSegments.slice(0, index + 1).join("/")
        const projectName = getProjectNameById(segment)

        return (
          <BreadcrumbItem key={path}>
            <BreadcrumbLink href={path}>
              {projectName
                ? projectName.charAt(0).toUpperCase() + projectName.slice(1)
                : segment.charAt(0).toUpperCase() + segment.slice(1)}
            </BreadcrumbLink>
          </BreadcrumbItem>
        )
      })}
    </Breadcrumb>
  )
}
