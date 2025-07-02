import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import {
  faChevronRight,
  faChevronLeft,
  faCircle,
} from "@fortawesome/free-solid-svg-icons"
import { IconButton } from "@chakra-ui/react"

interface Props {
  direction: "next" | "previous" | "today"
  isDisabled?: boolean
  onClick: () => void
}

const CalendarNavigationButton = ({
  direction,
  isDisabled,
  ...rest
}: Props) => {
  const getIcon = () => {
    if (direction === "next") {
      return faChevronRight
    }

    if (direction === "previous") {
      return faChevronLeft
    }

    return faCircle
  }

  return (
    <IconButton
      aria-label=""
      variant="outline"
      isDisabled={isDisabled}
      {...rest}
    >
      <FontAwesomeIcon icon={getIcon()} />
    </IconButton>
  )
}

export default CalendarNavigationButton
