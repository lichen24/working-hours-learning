import { Box, Flex, Text } from "@chakra-ui/react"
import { Link } from "@tanstack/react-router"

interface Props {
  to: string
  label: string
}

const LinkElement = ({ to, label }: Props) => {
  let isActive: boolean
  if (label === "Home") {
    isActive = window.location.pathname === to
  } else {
    isActive = window.location.pathname.startsWith(to)
  }

  return (
    <Flex direction={"column"} align={"center"}>
      <Link to={to}>
        <Text
          fontWeight={isActive ? "600" : "500"}
          color={isActive ? "#2B2E48" : "#8385A4"}
        >
          {label}
        </Text>
      </Link>

      {/* Blue underline under active link */}
      {isActive && (
        <Box
          bg={"firma.main"}
          h={"3px"}
          w={"20px"}
          bottom={-2}
          position={"relative"}
        />
      )}
    </Flex>
  )
}

export const NavbarRoutes = () => {
  return (
    <>
      <LinkElement to={"/"} label={"Home"} />
      <LinkElement to={"/projects"} label={"Projects"} />
      <LinkElement to={"/staff"} label={"Staff"} />
      <LinkElement to={"/events"} label={"Social & Events"} />
      <LinkElement to={"/working-hours"} label={"Working Hours"} />
    </>
  )
}
