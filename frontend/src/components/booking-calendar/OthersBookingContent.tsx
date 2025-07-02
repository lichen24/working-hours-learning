import { useAuth } from "@/hooks/use-auth"
import { Box, Flex, Text } from "@chakra-ui/react"
import { useContext } from "react"
import Booking from "./Booking"
import { BookingCalendarContext } from "./BookingCalendarContext"

interface Props {
  booking: Booking
}

const OthersBookingContent = ({ booking }: Props) => {
  const { deleteBooking } = useContext(BookingCalendarContext)
  const fullname = `${booking.user.firstName} ${booking.user.lastName}`
  const { user } = useAuth()

  return (
    <Flex justify="space-between" align="center" width="full">
      <Box>
        <Text fontSize="sm" color="white">
          Reserved by
        </Text>
        <Text fontSize="sm" color="white">
          {fullname}
        </Text>
      </Box>
    </Flex>
  )
}

export default OthersBookingContent
