import { dateUtils } from "@/utils/date"
import {
  Button,
  Heading,
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalOverlay,
  useMediaQuery,
} from "@chakra-ui/react"
import { useContext, useEffect } from "react"
import { BookingCalendarContext } from "./BookingCalendarContext"
import DayColumns from "./DayColumns"
import DayPicker from "./DayPicker"
import WeekPicker from "./WeekPicker"

interface Props {
  reservableName: string | undefined
  show: boolean
  onClose: () => void
}

const BookingCalendar = ({ reservableName, show, onClose }: Props) => {
  const {
    timeSlots,
    selectedDate,
    setSelectedDate,
    shownDates,
    setShownDates,
    selectedDateStartTimeSlotIndex,
    setSelectedDateStartTimeSlotIndex,
    selectedDateEndTimeSlotIndex,
    setSelectedDateEndTimeSlotIndex,
    createBooking,
  } = useContext(BookingCalendarContext)

  const [isViewportLarge] = useMediaQuery("(min-width: 62em)", { ssr: false })

  useEffect(() => {
    if (isViewportLarge) {
      const newShownDates = dateUtils.getCurrentOrNextWorkingWeek(shownDates[0])
      setShownDates(newShownDates)
    } else {
    }
    setSelectedDate(null)
  }, [isViewportLarge])

  const areRequiredSlotsSelected = () => {
    return selectedDateStartTimeSlotIndex !== null
  }

  const resetState = () => {
    setSelectedDate(null)
    setSelectedDateStartTimeSlotIndex(null)
    setSelectedDateEndTimeSlotIndex(null)
  }

  const onDatesChange = () => {
    setSelectedDateStartTimeSlotIndex(null)
    setSelectedDateEndTimeSlotIndex(null)
  }

  const handleReserve = () => {
    const startTime = timeSlots[selectedDateStartTimeSlotIndex!].start
    let endTime = timeSlots[selectedDateStartTimeSlotIndex!].end

    if (selectedDateEndTimeSlotIndex !== null) {
      endTime = timeSlots[selectedDateEndTimeSlotIndex].end
    }

    createBooking({
      date: selectedDate!,
      startTime: Number(startTime),
      endTime: Number(endTime),
    }).catch((error) => {
      console.log(error)
    })
    resetState()
  }

  const handleClose = () => {
    onClose()
    resetState()
  }

  return (
    <>
      <Modal
        size="maxWidth"
        isOpen={show}
        onClose={handleClose}
        scrollBehavior="inside"
      >
        <ModalOverlay />
        <ModalContent maxWidth="8xl">
          <ModalHeader>
            <Heading
              as="h3"
              marginBottom={{ base: "5", xl: "7" }}
              fontSize={{ base: "2xl", xl: "3xl" }}
              color="shade.900"
            >
              {reservableName}
            </Heading>
            {shownDates.length > 1 ? (
              <WeekPicker onWeekChange={onDatesChange} />
            ) : (
              <DayPicker onDayChange={onDatesChange} />
            )}
          </ModalHeader>
          <ModalBody>
            <DayColumns />
          </ModalBody>
          <ModalFooter gap="5">
            <Button variant="outline" onClick={handleClose}>
              Close
            </Button>
            <Button
              onClick={handleReserve}
              isDisabled={!areRequiredSlotsSelected()}
            >
              Reserve Now
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </>
  )
}

export default BookingCalendar
