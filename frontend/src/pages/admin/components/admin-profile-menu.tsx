import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { Link, useRouter } from "@tanstack/react-router"
import { useAuth } from "../../../hooks/use-auth"
import {
  faCaretDown,
  faSignOutAlt,
  faUser,
} from "@fortawesome/free-solid-svg-icons"
import {
  Button,
  Flex,
  Image,
  Menu,
  MenuButton,
  MenuItem,
  MenuList,
  Spacer,
  Text,
} from "@chakra-ui/react"

export const AdminProfileMenu = () => {
  const router = useRouter()
  const { user, signOut } = useAuth()

  return (
    <Menu>
      <MenuButton
        as={Button}
        rightIcon={<FontAwesomeIcon icon={faCaretDown} />}
        color={"black"}
        bg={"transparent"}
        border={"none"}
        px={"4px"}
        h={"48px"}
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

          <Flex direction="column">
            <Text>{`${user?.firstName} ${user?.lastName}`}</Text>
            <Text align={"center"} fontSize={"14px"} fontWeight={400}></Text>
          </Flex>
        </Flex>
      </MenuButton>

      <MenuList>
        {user?.id && (
          <Link
            to={"/profile/$profileId"} // This goes to admin profile in /ADMIN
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
  )
}
