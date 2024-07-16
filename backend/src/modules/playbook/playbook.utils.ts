import { Semester } from "@prisma/client"

/**
 * Function that determines the current semester based on provided month
 *
 * @returns - The current semester: SPRING for january to April, SUMMER for May to August and AUTUMN for September to December
 */

const getSemesterFromMonth = (): Semester => {
  const currentMonth = new Date().getMonth() + 1

  if (currentMonth >= 1 && currentMonth <= 4) {
    return "SPRING"
  } else if (currentMonth >= 5 && currentMonth <= 8) {
    return "SUMMER"
  } else {
    return "AUTUMN"
  }
}

export const playbookUtils = {
  getSemesterFromMonth,
}
