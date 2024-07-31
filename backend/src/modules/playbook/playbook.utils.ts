import { Semester } from "@prisma/client"

// Function that determines the current semester based on provided month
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
