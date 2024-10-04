import { z } from "zod"

const getRoleValidator = z.object({
  params: z.object({
    roleId: z.string(),
  }),
})
const createRoleValidator = z.object({
  body: z.object({
    name: z.string(),
    type: z.enum(["PM", "DEVELOPER", "DESIGNER", "MENTOR"]),
  }),
})

const updateRoleValidator = z.object({
  params: z.object({
    roleId: z.string(),
  }),
  body: z.object({
    name: z.string(),
    type: z.enum(["PM", "DEVELOPER", "DESIGNER", "MENTOR"]),
  }),
})

export const roleValidator = {
  getRoleValidator,
  createRoleValidator,
  updateRoleValidator,
}
