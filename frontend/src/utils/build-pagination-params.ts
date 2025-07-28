import { PaginationFilter } from "@/types/pagination/response.ts"

export const buildPaginationParams = (
  offset?: number,
  take?: number,
  filters?: PaginationFilter
) => {
  const params = new URLSearchParams()
  if (offset) params.set("offset", offset.toString())
  if (take) params.set("take", take.toString())

  for (const [key, value] of Object.entries(filters ?? {})) {
    if (Array.isArray(value)) {
      const stringValue = value.join(",") + ","
      params.set(key, stringValue)
    } else if (typeof value !== "undefined" && value !== null) {
      params.set(key, value.toString())
    }
  }
  return params
}
