import {
  Button,
  Flex,
  Image,
  Menu,
  MenuButton,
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
import { Link } from "@tanstack/react-router"
import { useState } from "react"
import { useAuth } from "../../hooks/use-auth"
import { CourseModal } from "./components/courses-modal"

interface Props {
  available: boolean
  toggleAvailability: () => void
}

export const ProfileMenu = ({ available, toggleAvailability }: Props) => {
  const { user, signOut } = useAuth()
  const [openModal, setOpenModal] = useState(false)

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
            <Text
              align={"center"}
              color={available ? "firma.main" : "firma.orange"}
              fontSize={"14px"}
              fontWeight={400}
            >
              {available ? "Available" : "Unvailable"}
            </Text>
          </Flex>
        </Flex>
      </MenuButton>

      <MenuList>
        <Flex align={"center"} mx={"12px"} pb={"16px"}>
          <Text mr={"10px"}>Available for a new project:</Text>
          <Switch
            isChecked={available}
            onChange={toggleAvailability}
            variant="green"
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
        <MenuItem onClick={() => setOpenModal(true)}>
          {openModal && (
            <CourseModal openModal={setOpenModal} title={"My Courses"} />
          )}
          My Courses
        </MenuItem>

        <MenuItem
          onClick={async () => {
            await signOut()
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
