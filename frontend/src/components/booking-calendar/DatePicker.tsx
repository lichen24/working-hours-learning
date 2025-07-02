import { enGB } from "date-fns/locale/en-GB"
import ReactDatePicker from "react-datepicker"
import "react-datepicker/dist/react-datepicker.css"
import "./datePicker.css"

interface Props {
  onChange: (date: Date) => void
}

const DatePicker = ({ onChange }: Props) => {
  const filterDate = (date: Date) => {
    // Disable weekends
    if (date.getDay() === 6 || date.getDay() === 0) {
      return false
    }
    // Disable all previous dates
    return date >= new Date(new Date().setHours(0, 0, 0, 0))
  }

  return (
    <ReactDatePicker
      onChange={(date) => {
        if (!date) return
        onChange(date)
      }}
      filterDate={filterDate}
      minDate={new Date()}
      inline={true}
      locale={enGB}
    />
  )
}

export default DatePicker
