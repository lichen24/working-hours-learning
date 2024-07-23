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
  Image,
  Menu,
  MenuButton,
  MenuGroup,
  MenuItem,
  MenuList,
  Show,
  Spacer,
  Switch,
  Text,
  useDisclosure,
  useMediaQuery,
} from "@chakra-ui/react"
import {
  faBars,
  faCaretDown,
  faSignOutAlt,
  faUser,
} from "@fortawesome/free-solid-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { Link, useRouter } from "@tanstack/react-router"
import { useState } from "react"
import { useAuth } from "../../hooks/use-auth"
import { NavbarRoutes } from "./navbar-routes"
import { NotificationMenu } from "./notification-menu"

export const Navbar = () => {
  const { user, signOut } = useAuth()
  const router = useRouter()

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
          <Menu>
            <MenuButton
              as={Button}
              rightIcon={<FontAwesomeIcon icon={faCaretDown} />}
              color={"black"}
              bg={"transparent"}
              border={"none"}
              px={"4px"}
              h="48px"
              _hover={{ bg: "gray.100" }}
            >
              <Flex alignItems="center" gap={2}>
                {user?.profileImage ? (
                  <Image
                    src={user?.profileImage}
                    borderRadius="full"
                    boxSize="40px"
                  />
                ) : (
                  <FontAwesomeIcon icon={faUser} size="lg" />
                )}

                {/* sm screens - show user name inside of the menu to save space. */}
                {isLargerThanMenuDrawerBreakpointWidth && (
                  <Flex dir="column">
                    <Text>{`${user?.firstName} ${user?.lastName}`}</Text>
                    <Text
                      position={"absolute"}
                      top={"33px"}
                      left={0}
                      w={"100%"}
                      color={available ? "firma.main" : "firma.orange"}
                      fontSize={"14px"}
                      fontWeight={400}
                    >
                      {available ? "Available" : "Unvailable"}
                    </Text>
                  </Flex>
                )}
              </Flex>
            </MenuButton>

            <MenuList>
              {!isLargerThanMenuDrawerBreakpointWidth && (
                <MenuGroup
                  title={`${user?.firstName} ${user?.lastName}`}
                ></MenuGroup>
              )}

              <Flex align={"center"} mx={"12px"} my={"6px"}>
                <Text mr={"10px"}>Available for a new project:</Text>
                <Switch
                  defaultChecked={available}
                  onChange={() => setAvailable(!available)}
                />
              </Flex>

              {user?.id && (
                <Link
                  to={"/profile/$profileId"}
                  params={{
                    profileId: user.id,
                  }}
                >
                  <MenuItem>My Profile</MenuItem>
                </Link>
              )}

              <MenuItem
                onClick={async () => {
                  await signOut()
                  router.invalidate()
                }}
              >
                Logout
                <Spacer />
                <FontAwesomeIcon icon={faSignOutAlt} />
              </MenuItem>
            </MenuList>
          </Menu>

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
