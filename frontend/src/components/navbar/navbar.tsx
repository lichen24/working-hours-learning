import { Flex, Spacer, Text, useMediaQuery } from "@chakra-ui/react"
import { Link, useLocation } from "@tanstack/react-router"
import { useState } from "react"
import { HamburgerMenu } from "./hamburger-menu"
import { NavbarRoutes } from "./navbar-routes"
import { NotificationMenu } from "./notification-menu"
import { ProfileMenu } from "./profile-menu"

export const Navbar = () => {
  const location = useLocation()
  // TODO: only for debug
  const [available, setAvailable] = useState(true)

  // Drawer attributes
  const menuDrawerBreakpointWidth: number = 1050
  const [isLargerThanMenuDrawerBreakpointWidth]: boolean[] = useMediaQuery(
    `(min-width: ${menuDrawerBreakpointWidth}px)`
  )

  // Don't show navbar on the following routes
  const isAuthRoute = [
    "/login",
    "/register",
    "/forgot-password",
    "/reset-password",
  ].some((path) => location.pathname.startsWith(path))

  if (isAuthRoute) return null

  return (
    <Flex
      h="80px"
      w="100%"
      bg="firma.whiteBg"
      borderBottom="1px solid #E2E8F0"
      justifyContent="center"
      alignItems="center"
      zIndex={1000}
      overflow={"hidden"}
    >
      <Flex
        maxW="1280px"
        w="100%"
        px={isLargerThanMenuDrawerBreakpointWidth ? "40px" : "10px"}
        alignItems="center"
      >
        {/* Logo */}
        <Flex gap="8px" justifyContent="center" alignItems="center">
          <Link to="/">
            <Text fontSize="33px" fontWeight="800" color={"firma.main"}>
              Project Gate
            </Text>
          </Link>
        </Flex>
        <Spacer />
        {/* Navigation links – on large screens */}
        {isLargerThanMenuDrawerBreakpointWidth && <NavbarRoutes />}
        <Spacer />
        <NotificationMenu />
        {/* Profile dropdown menu – on large screens */}
        {isLargerThanMenuDrawerBreakpointWidth && (
          <ProfileMenu available={available} setAvailable={setAvailable} />
        )}
        {/* Hamburger menu – on small screens */}
        {!isLargerThanMenuDrawerBreakpointWidth && (
          <HamburgerMenu available={available} setAvailable={setAvailable} />
        )}
      </Flex>
    </Flex>
  )
}
