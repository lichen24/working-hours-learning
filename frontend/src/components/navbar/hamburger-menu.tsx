import {
  Button,
  Drawer,
  DrawerBody,
  DrawerCloseButton,
  DrawerContent,
  DrawerHeader,
  DrawerOverlay,
  Flex,
  Text,
  useDisclosure,
} from "@chakra-ui/react"
import { faBars } from "@fortawesome/free-solid-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { Link } from "@tanstack/react-router"
import { NavbarRoutes } from "./navbar-routes"

export const HamburgerMenu = () => {
  const { isOpen, onOpen, onClose } = useDisclosure()

  return (
    <>
      <Button
        onClick={onOpen}
        color={"black"}
        bg={"transparent"}
        border={"none"}
        _hover={{ bg: "gray.100" }}
      >
        <FontAwesomeIcon icon={faBars} size="2xl" />
      </Button>

      <Drawer isOpen={isOpen} placement="right" size="xs" onClose={onClose}>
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
    </>
  )
}
