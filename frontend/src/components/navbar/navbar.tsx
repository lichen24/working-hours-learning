import {
  Box,
  Button,
  Drawer,
  DrawerBody,
  DrawerCloseButton,
  DrawerContent,
  DrawerHeader,
  DrawerOverlay,
  Flex,
  Show,
  Spacer,
  Text,
  useDisclosure,
  useMediaQuery,
} from "@chakra-ui/react"
import { faBars } from "@fortawesome/free-solid-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { Link } from "@tanstack/react-router"
import { useState } from "react"
import { NavbarRoutes } from "./navbar-routes"
import { NotificationMenu } from "./notification-menu"
import { ProfileMenu } from "./profile-menu"

export const Navbar = () => {
  // TODO - only for debug
  const [available, setAvailable] = useState(true)

  // Drawer attributes
  const menuDrawerBreakpointWidth: number = 1050
  const { isOpen, onOpen, onClose } = useDisclosure()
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
          <ProfileMenu
            available={available}
            setAvailable={setAvailable}
            isLargerThanMenuDrawerBreakpointWidth={
              isLargerThanMenuDrawerBreakpointWidth
            }
          />

          {/* Hamburger menu on small screens */}
          <Show breakpoint={`(max-width: ${menuDrawerBreakpointWidth - 1}px)`}>
            <Button
              onClick={onOpen}
              color={"black"}
              bg={"transparent"}
              border={"none"}
              _hover={{ bg: "gray.100" }}
            >
              <FontAwesomeIcon icon={faBars} size="2xl" />
            </Button>

            <Drawer
              isOpen={isOpen}
              placement="right"
              size="xs"
              onClose={onClose}
            >
              <DrawerOverlay />

              <DrawerContent>
                <DrawerCloseButton size={"lg"} />

                <DrawerHeader>
                  <Link to="/">
                    <Text fontSize="33px" fontWeight="800" color={"firma.main"}>
                      Project Gate
                    </Text>
                  </Link>
                </DrawerHeader>

                <DrawerBody onClick={onClose}>
                  <Flex flexDirection="column" gap="18px">
                    <NavbarRoutes />
                  </Flex>
                </DrawerBody>
              </DrawerContent>
            </Drawer>
          </Show>
        </Flex>
      </Flex>
    </Box>
  )
}
