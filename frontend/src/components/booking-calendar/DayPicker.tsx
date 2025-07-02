import { dateUtils } from "@/utils/date"
import { Flex, Heading, Text } from "@chakra-ui/react"
import { useContext } from "react"
import { BookingCalendarContext } from "./BookingCalendarContext"
import CalendarNavigationButton from "./CalendarNavigationButton"
import DatePickerPopover from "./DatePickerPopover"

interface Props {
  onDayChange: () => void
}

/**
 * A picker that allows navigating to the next or previous date and selecting a
 * specific date from a calendar popover.
 *
 * This is meant to be used for small screens.
 * */
const DayPicker = ({ onDayChange }: Props) => {
  const { shownDates, setShownDates } = useContext(BookingCalendarContext)

  const getHeading = () => {
    return shownDates[0].toLocaleString("en-GB", { weekday: "long" })
  }

  const getDateText = () => {
    const date = shownDates[0]
    const dayNumber = date.getDate()
    const monthName = date.toLocaleString("en-GB", { month: "long" })
    const year = date.getFullYear()

    return `${dayNumber} ${monthName} ${year}`
  }

  const handleNextClick = () => {
    setShownDates([dateUtils.getNextWorkingDay(shownDates[0])])
    onDayChange()
  }

  const handlePreviousClick = () => {
    setShownDates([dateUtils.getPrevioustWorkingDay(shownDates[0])])
    onDayChange()
  }

  const canGoBack = () => {
    return !!dateUtils.findDateFromDates(
      dateUtils.getCurrentOrNextWorkingDay(),
      shownDates
    )
  }

  return (
    <Flex align="center" width="full" justify="space-between">
      <CalendarNavigationButton
        direction="previous"
        onClick={handlePreviousClick}
        isDisabled={canGoBack()}
      />
      <DatePickerPopover>
        <Flex direction="column" align="center" gap="2.5">
          <Heading as="h4" fontSize="lg">
            {getHeading()}
          </Heading>
          <Text
            fontSize="sm"
            lineHeight="1em"
            fontWeight="normal"
            color="shade.900"
          >
            {getDateText()}
          </Text>
        </Flex>
      </DatePickerPopover>
      <CalendarNavigationButton direction="next" onClick={handleNextClick} />
    </Flex>
  )
}

export default DayPicker
