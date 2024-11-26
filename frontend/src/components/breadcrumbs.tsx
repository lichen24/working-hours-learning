import React from "react"
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink } from "@chakra-ui/react"
import { useLocation } from "@tanstack/react-router"
import { SlArrowRight } from "react-icons/sl"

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
    <Breadcrumb
      separator={<SlArrowRight size={12} color="#8385A4" />}
      aria-label="breadcrumb"
      size={"lg"}
    >
      {lastSegments.map((segment, index) => {
        const path =
          "/" +
          pathSegments
            .slice(0, pathSegments.length - lastSegments.length + index + 1)
            .join("/")

        const displayText = index === 0 ? previousSegment : currentSegment

        return (
          <BreadcrumbItem key={path}>
            <BreadcrumbLink
              href={index === 1 ? undefined : path}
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
