import { ReservableType } from "@/types/varaus-app/enums"
import { Reservable } from "@/types/varaus-app/responses"
import { Flex, Skeleton } from "@chakra-ui/react"
import { useState } from "react"
import BookingCalendar from "../../../../components/booking-calendar/BookingCalendar"
import { BookingCalendarContextProvider } from "../../../../components/booking-calendar/BookingCalendarContext"
import ReservableCard from "./ReservableCard"

interface Props {
  reservables: Reservable[]
  loading: boolean
  reservableType: ReservableType
}

const ReservableCardList = ({
  reservables,
  loading,
  reservableType,
}: Props) => {
  const [showReservationCalendar, setShowReservationCalendar] = useState(false)
  const [activeReservableId, setActiveReservableId] = useState<string | null>(
    null
  )

  const activeReservable = reservables.find(
    (item) => item.id === activeReservableId
  )

  const handleOpen = (reservableId: string) => {
    setActiveReservableId(reservableId)
    setShowReservationCalendar(true)
  }

  const handleClose = () => {
    setShowReservationCalendar(false)
    setActiveReservableId(null)
  }

  return (
    <>
      <BookingCalendarContextProvider
        reservableId={activeReservable?.id}
        reservableType={reservableType!}
      >
        <BookingCalendar
          reservableName={activeReservable?.name}
          show={showReservationCalendar}
          onClose={handleClose}
        />
      </BookingCalendarContextProvider>
      {loading ? (
        <Flex as="ul" justify="center" wrap="wrap" gap="5" width="full">
          <Skeleton height="280px" width="72" />
          <Skeleton height="280px" width="72" />
          <Skeleton height="280px" width="72" />
          <Skeleton height="280px" width="72" />
          <Skeleton height="280px" width="72" />
          <Skeleton height="280px" width="72" />
        </Flex>
      ) : (
        <Flex as="ul" justify="center" wrap="wrap" gap="5" width="full">
          {reservables.map((reservable) => (
            <ReservableCard
              key={reservable.id}
              reservable={reservable}
              onClick={handleOpen}
            />
          ))}
        </Flex>
      )}
    </>
  )
}
export default ReservableCardList
