import { useContext } from "react"
import {
  Flex,
  IconButton,
  Menu,
  MenuButton,
  MenuItem,
  MenuList,
  Text,
} from "@chakra-ui/react"
import { faEllipsisVertical, faXmark } from "@fortawesome/free-solid-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { BookingCalendarContext } from "./BookingCalendarContext"

interface Props {
  bookingId: string
}

const OwnBookingContent = ({ bookingId }: Props) => {
  const { deleteBooking } = useContext(BookingCalendarContext)

  return (
    <Flex justify="space-between" align="center" width="full">
      <Text fontSize="sm" color="white">
        Your booking
      </Text>
      <Menu>
        <MenuButton
          as={IconButton}
          variant="ghost"
          color="white"
          _hover={{ background: "whiteAlpha.300" }}
          _active={{ background: "whiteAlpha.300" }}
          size="sm"
          icon={<FontAwesomeIcon icon={faEllipsisVertical} />}
        />
        <MenuList>
          <MenuItem
            icon={<FontAwesomeIcon icon={faXmark} size="lg" />}
            color="danger.main"
            onClick={() => deleteBooking(bookingId)}
          >
            Cancel
          </MenuItem>
        </MenuList>
      </Menu>
    </Flex>
  )
}

export default OwnBookingContent
