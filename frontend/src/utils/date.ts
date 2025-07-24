const isDateBeforeToday = (date: Date) => {
  const today = new Date()
  today.setHours(12, 0, 0, 0)

  const dateCopy = new Date(date.getTime())
  dateCopy.setHours(12, 0, 0, 0)

  return dateCopy < today
}

const findDateFromDates = (date: Date, dates: Date[]) => {
  const dateCopy = new Date(date.getTime())
  dateCopy.setHours(12, 0, 0, 0)

  return dates.find((d) => {
    const dCopy = new Date(d.getTime())
    dCopy.setHours(12, 0, 0, 0)
    return dCopy.getTime() === dateCopy.getTime()
  })
}

/** date should be a working day. */
const getNextWorkingDay = (date: Date) => {
  const nextWorkingDay = new Date(date.getTime())
  nextWorkingDay.setHours(12, 0, 0, 0)

  // First day is sunday
  if (date.getDay() === 5) {
    nextWorkingDay.setDate(nextWorkingDay.getDate() + 3)
    return nextWorkingDay
  }

  nextWorkingDay.setDate(nextWorkingDay.getDate() + 1)
  return nextWorkingDay
}

/** date should be a working day. */
const getPrevioustWorkingDay = (date: Date) => {
  const previousWorkingDay = new Date(date.getTime())
  previousWorkingDay.setHours(12, 0, 0, 0)

  // First day is sunday
  if (date.getDay() === 1) {
    previousWorkingDay.setDate(previousWorkingDay.getDate() - 3)
    return previousWorkingDay
  }

  previousWorkingDay.setDate(previousWorkingDay.getDate() - 1)
  return previousWorkingDay
}

const getCurrentOrNextWorkingDay = (date = new Date()) => {
  const nextWorkingDay = new Date(date.getTime())
  nextWorkingDay.setHours(12, 0, 0, 0)

  // First day is sunday

  if (date.getDay() === 6) {
    nextWorkingDay.setDate(nextWorkingDay.getDate() + 2)
    return nextWorkingDay
  }

  if (date.getDay() === 0) {
    nextWorkingDay.setDate(nextWorkingDay.getDate() + 1)
    return nextWorkingDay
  }

  return date
}

/** If date is on weekend, the next weeks' monday is returned. */
const getCurrentOrNextWeeksMonday = (date = new Date()) => {
  const currentOrNextWorkingDay = getCurrentOrNextWorkingDay(date)
  // First day is sunday
  const currentOrNextWorkingDayNumber = currentOrNextWorkingDay.getDay()

  const monday = new Date(date.getTime())
  monday.setDate(
    currentOrNextWorkingDay.getDate() - (currentOrNextWorkingDayNumber - 1)
  )
  monday.setHours(12, 0, 0, 0)

  return monday
}

const getNextWorkingWeek = (currentMonday: Date) => {
  const dates = []

  for (let i = 0; i < 5; i++) {
    const date = new Date(currentMonday.getTime())
    date.setDate(currentMonday.getDate() + 7 + i)
    date.setHours(12, 0, 0, 0)
    dates.push(date)
  }

  return dates
}

const getPreviousWorkingWeek = (currentMonday: Date) => {
  const dates = []

  for (let i = 0; i < 5; i++) {
    const date = new Date(currentMonday.getTime())
    date.setDate(currentMonday.getDate() - 7 + i)
    date.setHours(12, 0, 0, 0)
    dates.push(date)
  }

  return dates
}

const getCurrentOrNextWorkingWeek = (date = new Date()) => {
  const currentOrNextWeeksMonday = getCurrentOrNextWeeksMonday(date)

  const dates = []

  for (let i = 0; i < 5; i++) {
    const newDate = new Date(date.getTime())
    newDate.setDate(currentOrNextWeeksMonday.getDate() + i)
    newDate.setHours(12, 0, 0, 0)
    dates.push(newDate)
  }

  return dates
}

export const dateUtils = {
  isDateBeforeToday,
  findDateFromDates,
  getNextWorkingDay,
  getPrevioustWorkingDay,
  getCurrentOrNextWorkingDay,
  getCurrentOrNextWeeksMonday,
  getNextWorkingWeek,
  getPreviousWorkingWeek,
  getCurrentOrNextWorkingWeek,
}
