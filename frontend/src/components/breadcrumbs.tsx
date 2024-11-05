import React from "react"
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink } from "@chakra-ui/react"
import { useLocation } from "@tanstack/react-router"

export const Breadcrumbs: React.FC = () => {
  const location = useLocation()

  // Get the current path from the location
  const pathSegments = location.pathname.split("/").filter(Boolean)

  return (
    <Breadcrumb separator=">" aria-label="breadcrumb">
      {pathSegments.map((segment, index) => {
        // Create a path for the current segment
        const path = "/" + pathSegments.slice(0, index + 1).join("/")

        return (
          <BreadcrumbItem key={path}>
            <BreadcrumbLink href={path}>
              {segment.charAt(0).toUpperCase() + segment.slice(1)}
            </BreadcrumbLink>
          </BreadcrumbItem>
        )
      })}
    </Breadcrumb>
  )
}
