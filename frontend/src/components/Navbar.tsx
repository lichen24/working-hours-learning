import { Link, Outlet } from "@tanstack/react-router"
import { TanStackRouterDevtools } from "@tanstack/router-devtools"
import {
  Button,
  Box,
  Flex,
  Spacer,
  Image,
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
import Footer from "./Footer"

// TODO
import logo from "../assets/projectGateFullLogo.svg"

// TODO: Translate from JS to TS
// This navbar should be done better later on

const Navbar = () => {
  // For dev purposes
  const user = {
    firstname: "Debug",
    lastname: "Joe",
  }

  // Drawer attributes
  const menuDrawerBreakpointWidth = 1024
  const { isOpen, onOpen, onClose } = useDisclosure()
  const [isLargerThanMenuDrawerBreakpointWidth] = useMediaQuery(
    `(min-width: ${menuDrawerBreakpointWidth}px)`
  )

  // Every Link in the navbar
  // Profile menu is an exception
  const NavbarRoutes = () => {
    return (
      <>
        <Link to="/projects" color="shade.900">
          Projects
        </Link>

        <Link to="/workingHours" color="shade.900">
          Working Hours
        </Link>

        <Link to="/playbooks" color="shade.900">
          Playbooks
        </Link>

        <Link to="/staff" color="shade.900">
          Staff
        </Link>

        <Link to="/events" color="shade.900">
          Social Media & Events
        </Link>

        {/* Remove this before deployment */}
        <TanStackRouterDevtools />
      </>
    )
  }

  return (
    <>
      <Box
        bg="white"
        h="80px"
        display="flex"
        justifyContent="center"
        alignItems="center"
        w="100%"
        borderBottom="1px solid #E2E8F0"
        zIndex={1000}
      >
        <Flex maxW="1280px" w="100%" px="20px" alignItems="center">
          <Flex
            gap="8px"
            justifyContent="center"
            alignItems="center"
            minW="280px"
          >
            <Link to="/">
              <Image src={logo} alt="" />
            </Link>
          </Flex>

          <Spacer />

          {/* Navigation links */}
          <Show breakpoint={`(min-width: ${menuDrawerBreakpointWidth}px)`}>
            <Flex gap="35px" alignItems="center">
              <NavbarRoutes />
            </Flex>
          </Show>

          <Spacer />

          <Flex gap="8px" alignItems="center">
            {/* User dropdown menu */}
            <Menu>
              <MenuButton
                as={Button}
                rightIcon={<FontAwesomeIcon icon={faCaretDown} />}
                variant="ghost"
                px="16px"
                h="48px"
              >
                <Flex alignItems="center" gap={2}>
                  <FontAwesomeIcon icon={faUser} size="lg" />
                  {/* In small screens, show user name inside of the menu to save space. */}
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
                {/* // TODO: Can be clicked only from text */}
                <MenuItem>
                  <Link to={"/profile"}>Profile</Link>
                </MenuItem>

                <MenuItem>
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
              <Button variant="ghost" onClick={onOpen}>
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
                  <DrawerCloseButton />
                  <DrawerHeader>
                    <Image src={logo} alt="" mt="18px" />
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

      {/* This shows the content of the page - see Tanstack router documentation */}
      <Outlet />
      <Footer />
    </>
  )
}

export default Navbar
