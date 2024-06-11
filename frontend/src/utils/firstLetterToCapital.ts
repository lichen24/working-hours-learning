export const firstLetterToCapital = (text: string) =>
  `${text?.charAt(0).toUpperCase()}${text?.slice(1).toLowerCase()}`
