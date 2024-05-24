import { z } from "zod"

const getLogoValidator = z.object({
  params: z.object({
    projectId: z.string().uuid(),
  }),
})

export const logoValidator = {
  getLogoValidator,
}
