import { userAPI } from "@/services/API/user"
import { FormatType } from "@/types/user/enums"
import { Flex, Spacer, Text, useMediaQuery } from "@chakra-ui/react"
import { Link, useLocation } from "@tanstack/react-router"
import { useEffect, useState } from "react"
import { useAuth } from "../../hooks/use-auth"
import { HamburgerMenu } from "./hamburger-menu"
import { NavbarRoutes } from "./navbar-routes"
import { NotificationMenu } from "./notification-menu"
import { ProfileMenu } from "./profile-menu"

export const Navbar = () => {
  const location = useLocation()
  const { user } = useAuth()
  const userId = user?.id

  const [available, setAvailable] = useState<boolean | null>(null)

  // Fetch user availability when the component mounts or userId changes
  // This is to ensure that the availability state is set correctly
  useEffect(() => {
    if (!userId) return
    const fetchAvailability = async () => {
      try {
        const userData = await userAPI.getById(userId, FormatType.FULL)
        setAvailable(userData.isAvailable)
      } catch (err) {
        console.error("Failed to get availability:", err)
      }
    }
    fetchAvailability()
  }, [userId])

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
        {userId &&
          available !== null &&
          isLargerThanMenuDrawerBreakpointWidth && (
            <ProfileMenu available={available} setAvailable={setAvailable} />
          )}
        {/* Hamburger menu – on small screens */}
        {userId &&
          available !== null &&
          !isLargerThanMenuDrawerBreakpointWidth && (
            <HamburgerMenu available={available} setAvailable={setAvailable} />
          )}
      </Flex>
    </Flex>
  )
}
