export const dateFormat = (date: Date): string => {
  return new Date(date).toLocaleDateString("fi-FI") // dd.mm.yyyy
}

interface DateAndTimeFormatOptions {
  year: "numeric"
  month: "2-digit"
  day: "2-digit"
  hour: "2-digit"
  minute: "2-digit"
}

export const dateAndTimeFormat = (date: Date): string => {
  const options: DateAndTimeFormatOptions = {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  }

  return new Date(date).toLocaleString("fi-FI", options) // dd.mm.yyyy hh:mm
}

export const dayAndMonthFormat = (date: Date): string => {
  const options: Intl.DateTimeFormatOptions = {
    day: "2-digit",
    month: "long",
  }
  const formattedDate = new Date(date).toLocaleDateString("en-GB", options)
  const [day, month] = formattedDate.split(" ")

  return `${day}.${month}` // dd.month
}
