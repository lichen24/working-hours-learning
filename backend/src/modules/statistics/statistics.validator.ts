import { z } from "zod"

const getResourcePageDataValidator = z.object({
  query: z.object({
    type: z.enum(["course", "year"]),
  }),
})

export const statisticsValidator = {
  getResourcePageDataValidator,
}
