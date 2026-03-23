export const normalizeSearchValue = (value: string) =>
  value.replace(/[+\s]+/g, "_")

export const displaySearchValue = (value: string) => value.replace(/_/g, " ")
