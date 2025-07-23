import { StatusCodes } from "http-status-codes"
import { client } from "../../db/prisma"
import { RequestError } from "../../utils/errors"

const getAllLanguages = async () => {
  const languages = await client.language.findMany({
    select: {
      name: true,
    },
  })
  if (!languages.length) {
    throw new RequestError(StatusCodes.NOT_FOUND, "No languages found!")
  }
  return languages.map((language) => ({
    name: language.name,
  }))
}

export const languageService = {
  getAllLanguages,
}
