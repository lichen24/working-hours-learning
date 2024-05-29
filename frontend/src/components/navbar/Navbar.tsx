import {
  Button,
  Box,
  Flex,
  Spacer,
  Menu,
  MenuButton,
  MenuList,
  MenuItem,
  MenuGroup,
  Show,
  Drawer,
  DrawerOverlay,
  DrawerContent,
  DrawerCloseButton,
  DrawerHeader,
  DrawerBody,
  useDisclosure,
  Text,
  useMediaQuery,
} from "@chakra-ui/react"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import {
  faSignOutAlt,
  faCaretDown,
  faBars,
  faUser,
} from "@fortawesome/free-solid-svg-icons"
import { Link } from "@tanstack/react-router"
import NavbarRoutes from "./NavbarRoutes"
import { signOut } from "../../utils/auth"

export default function Navbar() {
  // For dev purposes
  const user = {
    id: 1,
    firstname: "Debug",
    lastname: "Joe",
  }

  // Drawer attributes
  const menuDrawerBreakpointWidth: number = 1050
  const { isOpen, onOpen, onClose } = useDisclosure()
  const [isLargerThanMenuDrawerBreakpointWidth]: boolean[] = useMediaQuery(
    `(min-width: ${menuDrawerBreakpointWidth}px)`
  )

  if (window.location.pathname.startsWith("/login")) {
    return null
  } else {
    return (
      <>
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
                  px="16px"
                  h="48px"
                  _hover={{ bg: "gray.100" }}
                >
                  <Flex alignItems="center" gap={2}>
                    <FontAwesomeIcon icon={faUser} size="lg" />
                    {/* sm screens - show user name inside of the menu to save space. */}
                    {isLargerThanMenuDrawerBreakpointWidth && (
                      <Text>{`${user.firstname} ${user.lastname}`}</Text>
                    )}
                  </Flex>
                </MenuButton>

                <MenuList>
                  {!isLargerThanMenuDrawerBreakpointWidth && (
                    <MenuGroup
                      title={`${user.firstname} ${user.lastname}`}
                    ></MenuGroup>
                  )}

                  <Link
                    to={"/profile/$profileId"}
                    params={{ profileId: String(user.id) }}
                  >
                    <MenuItem>My Profile</MenuItem>
                  </Link>

                  {/* // TODO: Logout */}

                  <MenuItem onClick={() => signOut()}>
                    Logout
                    <Spacer />
                    <FontAwesomeIcon icon={faSignOutAlt} />
                  </MenuItem>
                </MenuList>
              </Menu>

              {/* Hamburger menu on small screens */}
              <Show
                breakpoint={`(max-width: ${menuDrawerBreakpointWidth - 1}px)`}
              >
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
                        <Text
                          fontSize="33px"
                          fontWeight="800"
                          color={"firma.main"}
                        >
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
      </>
    )
  }
}
