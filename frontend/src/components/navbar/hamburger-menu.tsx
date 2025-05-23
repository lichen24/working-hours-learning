import {
  Button,
  Drawer,
  DrawerBody,
  DrawerCloseButton,
  DrawerContent,
  DrawerHeader,
  DrawerOverlay,
  Flex,
  Image,
  Switch,
  Text,
  useDisclosure,
} from "@chakra-ui/react"
import { faBars, faSignOutAlt, faUser } from "@fortawesome/free-solid-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { Link, useRouter } from "@tanstack/react-router"
import { useAuth } from "../../hooks/use-auth"
import { NavbarRoutes } from "./navbar-routes"

interface Props {
  available: boolean
  setAvailable: (available: boolean) => void
}

export const HamburgerMenu = ({ available, setAvailable }: Props) => {
  const { isOpen, onOpen, onClose } = useDisclosure()
  const router = useRouter()
  const { user, signOut } = useAuth()

  return (
    <>
      <Button
        onClick={onOpen}
        color={"black"}
        bg={"transparent"}
        border={"none"}
        pr={0}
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

          <DrawerBody>
            <Flex flexDirection="column" gap="18px">
              {/* User info section */}
              {user && user.id && (
                <Link
                  to={"/profile/$profileId"}
                  params={{ profileId: user.id }}
                >
                  <Flex
                    alignItems="center"
                    gap={2}
                    w={"full"}
                    justifyContent={"center"}
                    onClick={onClose}
                  >
                    {user?.profileImage ? (
                      <Image
                        src={user?.profileImage}
                        borderRadius="full"
                        boxSize="40px"
                      />
                    ) : (
                      <FontAwesomeIcon icon={faUser} size="lg" />
                    )}

                    <Text>{`${user?.firstName} ${user?.lastName}`}</Text>
                  </Flex>
                </Link>
              )}

              <Flex align={"center"} mx={"12px"} pb={"16px"}>
                <Text mr={"10px"}>Available for a new project:</Text>
                <Switch
                  defaultChecked={available}
                  onChange={() => setAvailable(!available)}
                />
              </Flex>

              <Flex onClick={onClose} justifyContent={"center"}>
                <NavbarRoutes direction={"column"} />
              </Flex>

              <Flex
                onClick={async () => {
                  await signOut()
                  await router.invalidate()
                }}
                align={"center"}
                gap={2}
                cursor={"pointer"}
                width={"full"}
                justify={"center"}
                mt={"24px"}
              >
                Logout
                <FontAwesomeIcon icon={faSignOutAlt} />
              </Flex>
            </Flex>
          </DrawerBody>
        </DrawerContent>
      </Drawer>
    </>
  )
}
