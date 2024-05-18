import { Link } from "@tanstack/react-router"
import { TanStackRouterDevtools } from "@tanstack/router-devtools"
import { Box, Flex, Text } from "@chakra-ui/react"

// Every Link in the navbar
// Profile menu is separate
const NavbarRoutes = () => {
  const createLinkElement = (to: string, label: string) => {
    // This is for the blue underline for active links
    //
    // window.location.pathname is the current URL
    const isActive: boolean = window.location.pathname === to

    return (
      <>
        <Flex direction={"column"} align={"center"}>
          <Link to={to}>
            <Text
              fontWeight={isActive ? "600" : "500"}
              color={isActive ? "#2B2E48" : "#8385A4"}
            >
              {label}
            </Text>
          </Link>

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
      </>
    )
  }

  return (
    <>
      {createLinkElement("/projects", "Projects")}

      {createLinkElement("/workingHours", "Working Hours")}

      {createLinkElement("/playbooks", "Playbooks")}

      {createLinkElement("/events", "Social & Events")}

      {createLinkElement("/staff", "Staff")}

      {/* Remove this before deployment */}
      <TanStackRouterDevtools />
    </>
  )
}

export default NavbarRoutes
