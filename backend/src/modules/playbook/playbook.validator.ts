import { z } from "zod"
import { Semester } from "@prisma/client"

//ID for playbook entry, should get a way to automate this
const id = z.string()
//Should get this data from courses and tell if the student is an intern
const isIntern = z.boolean()
//This is a boolean for checking if the playbook is accepted (filled completely)
const accepted = z.boolean()
//Should make a way to get this automatically
const courseId = z.string()
//Should make a way to get this automatically
const studentId = z.string()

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
    id,
    isIntern,
    accepted,
    courseId,
    studentId,
  }),
})
