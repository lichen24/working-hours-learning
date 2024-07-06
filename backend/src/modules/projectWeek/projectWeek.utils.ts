
/**
 * This function is used to get the current week's number
 * ? Library to do this?
 * ! Library needed coz week 53 possible
 *
 * @returns - current week's numerical value
 */
export const getCurrentWeekNumber = (): number => {
  //Gets current date
  const currentDate = new Date()
  //Gets 1st of january from current year
  const januaryFirst = new Date(currentDate.getFullYear(), 0, 1)

  let daysUntilNextMonday: number
  //Calculate how many days till the next monday
  //If january 1st is monday, set the next monday to be now
  //Otherwise calculate how many days left till next monday
  if (januaryFirst.getDay() === 1) {
    daysUntilNextMonday = 0
  } else {
    daysUntilNextMonday = 7 - (januaryFirst.getDay() % 7)
  }
  //Calculates the date of next monday
  const nextMonday = new Date(
    currentDate.getFullYear(),
    0,
    januaryFirst.getDate() + daysUntilNextMonday
  )

  let weekNumber: number

  //If current date is before than the next monday set week number to 52
  //For example, if january 1st is on friday and not at the beginning of the week
  if (currentDate < nextMonday) {
    weekNumber = 52
  }
  //If current date is after next monday calculate the week number
  if (currentDate > nextMonday) {
    weekNumber = Math.ceil(
      (currentDate.getTime() - nextMonday.getTime()) / (24 * 3600 * 1000) / 7
    )
  } else {
    //If the current date is the next monday (Jan 1st is on monday) it is the first week
    weekNumber = 1
  }

  return weekNumber
}

//gives into api console whats the current week is
console.log(`Current week number is: ${getCurrentWeekNumber()}`)