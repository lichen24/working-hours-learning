/**
 * Parses a string to its corresponding JavaScript type.
 *
 * @param target - The string to be parsed. It can be a string representation of various types or undefined.
 * @returns The parsed value which can be a string, number, boolean, null, or undefined.
 *
 * @remarks
 * - If the input is an empty string, it returns an empty string.
 * - If the input is "null", it returns `null`.
 * - If the input is "undefined", it returns `undefined`.
 * - If the input is "true" or "false", it returns the corresponding boolean value.
 * - If the input is a numeric string, it returns the corresponding number.
 * - For any other string, it returns the string itself.
 * - If the input is not a string, it returns the input as is.
 */
const parse = (target: string | undefined) => {
  switch (typeof target) {
    case "string":
      if (target === "") {
        return ""
      } else if (target === "null") {
        return null
      } else if (target === "undefined") {
        return undefined
      } else if (target === "true" || target === "false") {
        return target === "true"
      } else if (!isNaN(Number(target))) {
        return Number(target)
      } else if (target.includes(",")) {
        const targetArray = target.split(",").filter(Boolean)
        return targetArray
      } else if (target.includes("%2C")) {
        const targetArray = target.split("%2C").filter(Boolean)
        return targetArray
      } else if (target.includes("+")) {
        return target.replace("+", " ")
      } else if (target.includes("%C3%A4")) {
        return target.replace("%C3%A4", "ä")
      } else if (target.includes("%C3%B6")) {
        return target.replace("%C3%B6", "ö")
      } else if (target.includes("%C3%A5")) {
        return target.replace("%C3%A5", "å")
      } else {
        return target
      }
    default:
      return target
  }
}

/**
 * Parses a query string into an object where the keys are the query parameter names
 * and the values are the corresponding query parameter values.
 *
 * @param {string} target - The query string to parse.
 * @returns {Record<string, string>} An object representing the parsed query parameters.
 * @throws {Error} If a query parameter is invalid.
 */
export const queryParser = (target: string): Record<string, string> => {
  if (!target) {
    return {}
  }

  const queryParts = target.split("&")
  let queryObject = {}

  queryParts.forEach((part) => {
    const [key, value] = part.split("=")

    if (!key) {
      throw new Error("Invalid query")
    }

    queryObject = {
      ...queryObject,
      [key]: parse(value),
    }
  })

  return queryObject
}
