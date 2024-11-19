import React from "react"
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink } from "@chakra-ui/react"
import { useLocation } from "@tanstack/react-router"

interface BreadcrumbsProps {
  previousSegment: string
  currentSegment: string
}

export const Breadcrumbs: React.FC<BreadcrumbsProps> = ({
  previousSegment,
  currentSegment,
}) => {
  const location = useLocation()
  const pathSegments = location.pathname.split("/").filter(Boolean)

  const lastSegments = pathSegments.slice(-2)

  return (
    <Breadcrumb separator=">" aria-label="breadcrumb">
      {lastSegments.map((segment, index) => {
        const path = "/" + pathSegments.slice(0, index + 1).join("/")

        const displayText =
          index === 0 ? previousSegment : index === 1 ? currentSegment : segment

        return (
          <BreadcrumbItem key={path}>
            <BreadcrumbLink
              href={path}
              _hover={{ textDecoration: "none" }}
              color={index === 0 ? "gray.500" : "inherit"}
            >
              {displayText.charAt(0).toUpperCase() + displayText.slice(1)}
            </BreadcrumbLink>
          </BreadcrumbItem>
        )
      })}
    </Breadcrumb>
  )
}
