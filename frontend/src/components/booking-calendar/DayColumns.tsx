import { useContext } from "react"
import { Flex } from "@chakra-ui/react"
import TimeSlotTitlesColumn from "./TimeSlotTitlesColumn"
import DayColumn from "./DayColumn"
import { BookingCalendarContext } from "./BookingCalendarContext"

const TIME_SLOT_HEIGHT = { base: "3rem", lg: "2.5rem" }

const DayColumns = () => {
  const { shownDates } = useContext(BookingCalendarContext)

  return (
    <Flex width="full">
      <TimeSlotTitlesColumn timeSlotHeight={TIME_SLOT_HEIGHT} />
      <Flex as="ul" width="full" flexGrow={1} listStyleType="none">
        {shownDates.map((date, i) => (
          <DayColumn key={i} date={date} timeSlotHeight={TIME_SLOT_HEIGHT} />
        ))}
      </Flex>
    </Flex>
  )
}

export default DayColumns
