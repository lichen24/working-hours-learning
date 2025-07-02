import { Box, Flex, Text } from "@chakra-ui/react"
import { Link, useLocation } from "@tanstack/react-router"

interface LinkElementProps {
  to: string
  label: string
}

const LinkElement = ({ to, label }: LinkElementProps) => {
  const location = useLocation()
  let isActive: boolean

  if (label === "Home") {
    isActive = location.pathname === to
  } else {
    isActive = location.pathname.startsWith(to)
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

interface Props {
  direction?: "row" | "column"
}

export const NavbarRoutes = ({ direction = "row" }: Props) => {
  return (
    <Flex gap={"35px"} direction={direction}>
      <LinkElement to={"/"} label={"Home"} />
      <LinkElement to={"/projects"} label={"Projects"} />
      <LinkElement to={"/staff"} label={"Staff"} />
      <LinkElement to={"/events"} label={"Social & Events"} />
      <LinkElement to={"/working-hours"} label={"Working Hours"} />
      <LinkElement to={"/varaus-app"} label={"VarausApp"} />
    </Flex>
  )
}
