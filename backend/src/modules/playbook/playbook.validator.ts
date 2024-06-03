import { z } from "zod"

//This is a boolean for checking if the playbook is accepted (filled completely)
const accepted = z.boolean()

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
