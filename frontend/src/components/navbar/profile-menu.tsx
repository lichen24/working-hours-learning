import {
  Button,
  Flex,
  Image,
  Menu,
  MenuButton,
  MenuGroup,
  MenuItem,
  MenuList,
  Spacer,
  Switch,
  Text,
} from "@chakra-ui/react"
import {
  faCaretDown,
  faSignOutAlt,
  faUser,
} from "@fortawesome/free-solid-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { Link, useRouter } from "@tanstack/react-router"
import { useAuth } from "../../hooks/use-auth"

interface Props {
  isLargerThanMenuDrawerBreakpointWidth: boolean
  available: boolean
  setAvailable: (available: boolean) => void
}

export const ProfileMenu = ({
  isLargerThanMenuDrawerBreakpointWidth,
  available,
  setAvailable,
}: Props) => {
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

          {/* sm screens - show user name inside of the menu to save space. */}
          {isLargerThanMenuDrawerBreakpointWidth && (
            <Flex dir="column">
              <Text>{`${user?.firstName} ${user?.lastName}`}</Text>
              <Text
                position={"absolute"}
                top={"33px"}
                w={"calc(100% - 40px - 24px)"}
                align={"center"}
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
          <MenuGroup title={`${user?.firstName} ${user?.lastName}`}></MenuGroup>
        )}

        <Flex align={"center"} mx={"12px"} pb={"16px"}>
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
  )
}
