import { z } from "zod"
import { Semester } from "@prisma/client"

//This is a boolean for checking if the playbook is accepted (filled completely)
const accepted = z.boolean()

/**
 * Function that determines the current semester based on provided month
 * 
 * @param month - The numeric value of current month (January = 1, February = 2 etc.)
 * @returns - The current semester: SPRING for january to April, SUMMER for May to August and AUTUMN for September to December
 */
export const getSemesterFromMonth = (month: number): Semester => {
  if (month >= 1 && month <= 4) {
    return "SPRING"
  } else if (month >= 5 && month <= 8) {
    return "SUMMER"
  } else {
    return "AUTUMN"
  }
}

const createPlaybook = z.object({
  body: z.object({
    accepted,
  }),
})

const getPlaybookById = z.object({
  params: z.object({
    id: z.string()
  })
})

export const playbookValidator = {
  createPlaybook,
  getPlaybookById,
}
