import computerImage from "@/assets/computer.png"
import groupmeetImage from "@/assets/groupmeet.png"
import itemImage from "@/assets/item.png"
import { varausAppService } from "@/services/API/varaus-app"
import { Booking } from "@/types/varaus-app/requests"
import {
  Box,
  Button,
  Flex,
  HStack,
  Heading,
  IconButton,
  Image,
  Menu,
  MenuButton,
  MenuItem,
  MenuList,
  Text,
  VStack,
} from "@chakra-ui/react"
import { faEllipsisVertical, faXmark } from "@fortawesome/free-solid-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"

interface Props {
  booking: Booking
  removeBooking: (bookingId: string) => void
}

/**
 * Reservation list item showing the date and time and a button for cancelling
 * it.
 *
 * Props:
 * - reservation: object that has _id, date, startTime and endTime.
 * - setReservation: callback for setting reservations, used for deletion.
 * */
const OwnBooking = ({ booking, removeBooking }: Props) => {
  const getDateText = () => {
    const date = new Date(booking.date)

    const day = date.getDate()
    const monthName = date.toLocaleString("en-GB", { month: "long" })
    const year = date.getFullYear()

    return `${day} ${monthName} ${year}`
  }

  const getTimeText = () => {
    return `${booking.startTime} - ${booking.endTime}`
  }

  const handleDelete = async () => {
    await varausAppService.removeReservation(booking.id)
    removeBooking(booking.id)
  }

  const getReservableImage = () => {
    if (booking.reservable.type === "Computer") {
      return computerImage
    }

    if (booking.reservable.type === "MeetingSpace") {
      return groupmeetImage
    }

    if (booking.reservable.type === "Item") {
      return itemImage
    }
  }

  return (
    <Flex
      direction={{ base: "column", lg: "row" }}
      align={{ base: "flex-start", lg: "center" }}
      justify="space-between"
      gap={{ base: "4", lg: "8" }}
      width="full"
      padding={{ base: "4", lg: "6" }}
      borderRadius="lg"
      background="shade.100"
    >
      <Flex
        width={{ base: "full", lg: "initial" }}
        justify="space-between"
        minWidth="300px"
      >
        <HStack gap="4">
          <Image
            src={getReservableImage()}
            alt=""
            width={{ base: "30px", lg: "80px" }}
            height={{ base: "30px", lg: "80px" }}
          />
          <Heading as="h2" fontSize="xl">
            {booking.reservable.name}
          </Heading>
        </HStack>
        <Box display={{ base: "initial", lg: "none" }}>
          <Menu>
            <MenuButton
              as={IconButton}
              variant="ghost"
              color="black"
              _hover={{ background: "blackAlpha.200" }}
              _active={{ background: "blackAlpha.200" }}
              size="lg"
              icon={<FontAwesomeIcon icon={faEllipsisVertical} />}
            />
            <MenuList>
              <MenuItem
                icon={<FontAwesomeIcon icon={faXmark} size="lg" />}
                color="danger.main"
                onClick={handleDelete}
              >
                Cancel
              </MenuItem>
            </MenuList>
          </Menu>
        </Box>
      </Flex>
      <HStack
        width={{ base: "full", lg: "40%" }}
        maxWidth={{ base: "full", lg: "lg" }}
        padding={{ base: "3", lg: "5" }}
        borderRadius="lg"
        background="white"
        boxShadow="0px 0px 12px rgba(0, 0, 0, 0.08)"
      >
        <VStack align="flex-start" gap="1" width="50%">
          <Heading as="h3" fontSize="sm" color="shade.600">
            Date
          </Heading>
          <Text
            as="span"
            fontSize="xl"
            fontWeight="semibold"
            color="primary.main"
          >
            {getDateText()}
          </Text>
        </VStack>
        <VStack align="flex-start" gap="1" width="50%">
          <Heading as="h3" fontSize="sm" color="shade.600">
            Time
          </Heading>
          <Text
            as="span"
            fontSize="xl"
            fontWeight="semibold"
            color="primary.main"
          >
            {getTimeText()}
          </Text>
        </VStack>
      </HStack>
      <Button
        colorScheme="danger"
        size="lg"
        display={{ base: "none", md: "initial" }}
        onClick={handleDelete}
      >
        Cancel
      </Button>
    </Flex>
  )
}

export default OwnBooking
