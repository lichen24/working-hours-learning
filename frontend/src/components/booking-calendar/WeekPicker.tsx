import { HStack, Heading, Text, VStack } from "@chakra-ui/react"

import { useContext } from "react"

import { dateUtils } from "@/utils/date"
import { BookingCalendarContext } from "./BookingCalendarContext"
import CalendarNavigationButton from "./CalendarNavigationButton"
import DatePickerPopover from "./DatePickerPopover"

interface Props {
  onWeekChange: () => void
}

/**
 * A picker that allows navigating to the next or previous week and selecting a
 * specific week from a calendar popover.
 *
 * This is meant to be used for large screens.
 * */
const WeekPicker = ({ onWeekChange }: Props) => {
  const { shownDates, setShownDates } = useContext(BookingCalendarContext)

  // The length of shown dates depends on viewport width and is set using
  // useEffect. This happens in the wrong order, so prevent an error by
  // returning null if shownDates doesn't contain whole week.
  if (shownDates.length < 5) {
    return null
  }

  const getHeading = () => {
    const startDate = shownDates[0]
    const endDate = shownDates[4]
    const startNumber = startDate.getDate()
    const endNumber = endDate.getDate()
    const startMonthName = startDate.toLocaleString("en-GB", { month: "long" })
    const endMonthName = endDate.toLocaleString("en-GB", { month: "long" })
    const startYear = startDate.getFullYear()
    const endYear = endDate.getFullYear()

    if (startYear !== endYear) {
      return `${startNumber} ${startMonthName} ${startYear} – ${endNumber} ${endMonthName} ${endYear}`
    }

    if (startMonthName === endMonthName) {
      return `${startNumber}–${endNumber} ${endMonthName} ${startYear}`
    }

    return `${startNumber} ${startMonthName} – ${endNumber} ${endMonthName} ${startYear}`
  }

  const handlePreviousClick = () => {
    setShownDates(dateUtils.getPreviousWorkingWeek(shownDates[0]))
    onWeekChange()
  }

  const handleTodayClick = () => {
    setShownDates(dateUtils.getCurrentOrNextWorkingWeek())
    onWeekChange()
  }

  const handleNextClick = () => {
    setShownDates(dateUtils.getNextWorkingWeek(shownDates[0]))
    onWeekChange()
  }

  const canGoBack = () => {
    return !!dateUtils.findDateFromDates(
      dateUtils.getCurrentOrNextWorkingDay(),
      shownDates
    )
  }

  return (
    <HStack align="center" spacing="5">
      <HStack spacing="2.5">
        <CalendarNavigationButton
          direction="previous"
          onClick={handlePreviousClick}
          isDisabled={canGoBack()}
        />
        <CalendarNavigationButton
          direction="today"
          onClick={handleTodayClick}
        />
        <CalendarNavigationButton direction="next" onClick={handleNextClick} />
      </HStack>
      <DatePickerPopover>
        <VStack align="flex-start" spacing="2.5">
          <Heading as="h4" fontSize={{ base: "lg", xl: "xl" }}>
            {getHeading()}
          </Heading>
          <Text
            fontSize={{ base: "sm", xl: "lg" }}
            lineHeight="1em"
            fontWeight="normal"
            color="shade.900"
          ></Text>
        </VStack>
      </DatePickerPopover>
    </HStack>
  )
}

export default WeekPicker
