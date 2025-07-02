import { Flex } from "@chakra-ui/react"
import { useContext } from "react"
import type { Booking } from "../../types/varaus-app/requests"
import { BookingCalendarContext } from "./BookingCalendarContext"
import OthersBookingContent from "./OthersBookingContent"

import { useAuth } from "@/hooks/use-auth"
import OwnBookingContent from "./OwnBookingContent"

interface Props {
  booking: Booking
  timeSlotHeight: { base: string; lg: string }
}

/**
 * A component that shows a reservation over the time slots.
 *
 * If the reservation is the user's own, a menu from which the reservation can
 * be deleted is also shown in the component.
 */
const Booking = ({ booking, timeSlotHeight }: Props) => {
  const { shownDates, timeSlots } = useContext(BookingCalendarContext)
  const { user } = useAuth()
  const isOwnBooking = user!.id === booking.userId

  const getPositionMultiplier = () => {
    return timeSlots.map((slot) => slot.start).indexOf(booking.startTime)
  }

  const getStartAndEndIndex = () => {
    const startSlotIndex = timeSlots
      .map((slot) => slot.start)
      .indexOf(booking.startTime)
    const endSlotIndex = timeSlots
      .map((slot) => slot.end)
      .indexOf(booking.endTime)

    return [startSlotIndex, endSlotIndex]
  }

  const getHeightMultiplier = () => {
    const [startSlotIndex, endSlotIndex] = getStartAndEndIndex()
    return endSlotIndex - startSlotIndex + 1
  }

  const isMultiSlot = () => {
    const [startSlotIndex, endSlotIndex] = getStartAndEndIndex()
    return startSlotIndex !== endSlotIndex
  }

  return (
    <Flex
      as="li"
      align={isMultiSlot() ? "flex-start" : "center"}
      position="absolute"
      top={{
        base: `calc(${timeSlotHeight.base} * ${getPositionMultiplier()})`,
        lg: `calc(${timeSlotHeight.lg} * ${getPositionMultiplier()})`,
      }}
      // Leave some gap between reservations on different days
      width={shownDates.length > 1 ? "calc(100% - 4px)" : "full"}
      // Leave some gap between reservations on same day
      height={{
        base: `calc(${timeSlotHeight.base} * ${getHeightMultiplier()} - 4px)`,
        lg: `calc(${timeSlotHeight.lg} * ${getHeightMultiplier()} - 4px)`,
      }}
      padding={isOwnBooking && !isMultiSlot() ? 0 : "2.5"}
      paddingLeft="2.5"
      paddingRight="2"
      background={isOwnBooking ? "primary.main" : "danger.main"}
      pointerEvents="initial"
    >
      {isOwnBooking ? (
        <OwnBookingContent bookingId={booking.id} />
      ) : (
        <OthersBookingContent booking={booking} />
      )}
    </Flex>
  )
}

export default Booking
