import { z } from "zod"
import { Semester } from "@prisma/client"

//This is a boolean for checking if the playbook is accepted (filled completely)
const accepted = z.boolean()
//Should make a way to get this automatically
const courseId = z.string()

// A function to define which semester it is using a month's number which is gotten from service
export const getSemesterFromMonth = (month: number): Semester => {
  if (month >= 1 && month <= 4) {
    return "SPRING"
  } else if (month >= 5 && month <= 8) {
    return "SUMMER"
  } else {
    return "AUTUMN"
  }
}

export const createPlaybook = z.object({
  body: z.object({
    accepted,
    courseId,
  }),
})
