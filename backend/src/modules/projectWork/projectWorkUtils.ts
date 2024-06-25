

/**
 * Function to calculate work duration in minutes
 *
 * @param startTime - Starting time in Date form example: 2024-06-24T20:00:00.000Z
 * @param endTime - Ending time in Date form example: 2024-06-24T22:00:00.000Z
 * @returns - Duration of work between start and end time in minutes
 */
const workDurationCalc = async (startTime: Date, endTime: Date) => {
  // getTime() function returns milliseconds so 1000 * 60 means converting to seconds and then minutes
  return (endTime.getTime() - startTime.getTime()) / (1000 * 60)
}

/**
 * Function to calculate hours and minutes from work duration (which is only in minutes)
 *
 * @param workDuration - Duration of work in a single project work entry as minutes
 * @returns - An object which has done work in hours and minutes
 */
const workDurationInHours = (workDuration: number) => {
  const workHours = Math.floor(workDuration / 60)
  const workMinutes = workDuration % 60

  return { workHours, workMinutes }
}

const combinedWorkHoursCalc = (entries: Array<{ workDuration: number }>) => {
  let totalHours = 0
  let totalMinutes = 0

  entries.map((entry) => {
    const { workDuration } = entry
    const { workHours, workMinutes } = workDurationInHours(workDuration)
    totalHours += workHours
    totalMinutes += workMinutes
  })

  totalHours += Math.floor(totalMinutes / 60)
  totalMinutes = totalMinutes % 60

  return { totalHours, totalMinutes }
}

export const projectWorkUtils = {
  workDurationCalc,
  workDurationInHours,
  combinedWorkHoursCalc,
}