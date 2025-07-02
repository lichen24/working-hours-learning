import { PageContainer } from "@/components/page-container"
import { useAuth } from "@/hooks/use-auth"
import { varausAppService } from "@/services/API/varaus-app"
import { Booking } from "@/types/varaus-app/requests"
import { Heading, Text, VStack } from "@chakra-ui/react"
import { useEffect, useState } from "react"
import OwnBooking from "./components/OwnBooking"

const MyBookingsPage = () => {
  const [bookings, setBookings] = useState<Booking[]>([])
  const [bookingsLoading, setBookingsLoading] = useState(false)
  const { user } = useAuth()

  useEffect(() => {
    const fetchBookings = async () => {
      setBookingsLoading(true)
      const response = await varausAppService.getBookingsByUserId(user!.id!)
      setBookings(response!)
      setBookingsLoading(false)
    }
    fetchBookings()
  }, [])

  return (
    <PageContainer>
      <Heading as="h1" size="2xl" marginBottom="10">
        My Bookings
      </Heading>
      {bookingsLoading ? (
        "Loading..."
      ) : (
        <VStack
          as="ul"
          gap="4"
          width="full"
          maxWidth="7xl"
          listStyleType="none"
        >
          {bookings.length > 0 &&
            bookings.map((booking) => (
              <OwnBooking
                key={booking.id}
                booking={booking}
                removeBooking={(bookingId: string) => {
                  setBookings((prev) =>
                    prev.filter((booking) => booking.id !== bookingId)
                  )
                }}
              />
            ))}
          {bookings.length == 0 && <Text>No reservations</Text>}
        </VStack>
      )}
    </PageContainer>
  )
}

export default MyBookingsPage
