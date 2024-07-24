import { Box, Flex, Show, Spacer, Text, useMediaQuery } from "@chakra-ui/react"
import { Link } from "@tanstack/react-router"
import { useState } from "react"
import { HamburgerMenu } from "./hamburger-menu"
import { NavbarRoutes } from "./navbar-routes"
import { NotificationMenu } from "./notification-menu"
import { ProfileMenu } from "./profile-menu"

export const Navbar = () => {
  // TODO - only for debug
  const [available, setAvailable] = useState(true)

  // Drawer attributes
  const menuDrawerBreakpointWidth: number = 1050
  const [isLargerThanMenuDrawerBreakpointWidth]: boolean[] = useMediaQuery(
    `(min-width: ${menuDrawerBreakpointWidth}px)`
  )

  // don't show navbar on login page
  if (window.location.pathname.startsWith("/login")) return null

  return (
    <Box
      bg="firma.whiteBg"
      h="80px"
      display="flex"
      justifyContent="center"
      alignItems="center"
      w="100%"
      borderBottom="1px solid #E2E8F0"
      zIndex={1000}
      overflow={"hidden"}
    >
      <Flex maxW="1280px" w="100%" px="40px" alignItems="center">
        {/* Logo */}
        <Flex gap="8px" justifyContent="center" alignItems="center">
          <Link to="/">
            <Text fontSize="33px" fontWeight="800" color={"firma.main"}>
              Project Gate
            </Text>
          </Link>
        </Flex>

        <Spacer />

        {/* Navigation links - on large screens */}
        <Show breakpoint={`(min-width: ${menuDrawerBreakpointWidth}px)`}>
          <Flex gap={"35px"}>
            <NavbarRoutes />
          </Flex>
        </Show>
        <Spacer />

        <NotificationMenu />

        {/* User menu always and hamburger menu on small screens */}
        <Flex gap="8px" alignItems="center">
          {/* User dropdown menu */}
          {isLargerThanMenuDrawerBreakpointWidth && (
            <ProfileMenu available={available} setAvailable={setAvailable} />
          )}

          {/* Hamburger menu on small screens */}
          <Show breakpoint={`(max-width: ${menuDrawerBreakpointWidth - 1}px)`}>
            <HamburgerMenu />
          </Show>
        </Flex>
      </Flex>
    </Box>
  )
}
