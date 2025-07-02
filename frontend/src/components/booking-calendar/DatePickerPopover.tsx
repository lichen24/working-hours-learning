import { useContext, useState } from "react"
import {
  Button,
  Popover,
  PopoverArrow,
  PopoverBody,
  PopoverContent,
  PopoverTrigger,
} from "@chakra-ui/react"
import DatePicker from "./DatePicker"
import { BookingCalendarContext } from "./BookingCalendarContext"
import { dateUtils } from "@/utils/date"

const DatePickerPopover = ({ children }: React.PropsWithChildren) => {
  const [isOpen, setIsOpen] = useState(false)

  const { shownDates, setShownDates } = useContext(BookingCalendarContext)

  const handleChange = (date: Date) => {
    if (shownDates.length > 1) {
      setShownDates(dateUtils.getCurrentOrNextWorkingWeek(date))
    } else {
      setShownDates([dateUtils.getCurrentOrNextWorkingDay(date)])
    }
    setIsOpen(false)
  }

  return (
    <Popover
      isOpen={isOpen}
      onOpen={() => setIsOpen(true)}
      onClose={() => setIsOpen(false)}
    >
      <PopoverTrigger>
        <Button
          variant="ghost"
          width="fit-content"
          height="fit-content"
          padding="2"
          borderRadius="xl"
          color="black"
        >
          {children}
        </Button>
      </PopoverTrigger>
      <PopoverContent width="85vw" maxWidth="sm" padding="1.5">
        <PopoverArrow />
        <PopoverBody>
          <DatePicker onChange={handleChange} />
        </PopoverBody>
      </PopoverContent>
    </Popover>
  )
}

export default DatePickerPopover
