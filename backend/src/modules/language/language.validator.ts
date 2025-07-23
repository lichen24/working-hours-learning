import { z } from "zod"

const getLanguagesValidator = z.object({
  language: z.string().optional(),
})

export const languageValidator = {
  getLanguagesValidator,
}
