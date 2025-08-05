import { Breadcrumb, BreadcrumbItem, BreadcrumbLink } from "@chakra-ui/react"
import { useLocation } from "@tanstack/react-router"
import { SlArrowRight } from "react-icons/sl"

interface BreadcrumbsProps {
  firstSegment?: string
  previousSegment: string
  currentSegment: string
  mb?: string
}

export const Breadcrumbs = ({
  firstSegment,
  previousSegment,
  currentSegment,
  mb,
}: BreadcrumbsProps) => {
  const location = useLocation()
  const pathSegments = location.pathname.split("/").filter(Boolean)
  const segments = []

  if (firstSegment) {
    segments.push({
      text: firstSegment,
      path: `/${pathSegments.slice(0, -2).join("/")}`,
    })
  }

  segments.push({
    text: previousSegment,
    path: `/${pathSegments.slice(0, -1).join("/")}`,
  })
  segments.push({ text: currentSegment, path: location.pathname })

  return (
    <Breadcrumb
      separator={<SlArrowRight size={12} color="#8385A4" />}
      aria-label="breadcrumb"
      size={"lg"}
    >
      {segments.map((item) => {
        const isCurrentPage = item.path === location.pathname

        return (
          <BreadcrumbItem key={item.path} mb={mb}>
            <BreadcrumbLink
              href={isCurrentPage ? undefined : item.path}
              _hover={{ textDecoration: "none" }}
              color={isCurrentPage ? "firma.text" : "gray.500"}
            >
              {item.text.charAt(0).toUpperCase() + item.text.slice(1)}
            </BreadcrumbLink>
          </BreadcrumbItem>
        )
      })}
    </Breadcrumb>
  )
}
