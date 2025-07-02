import { UseToastOptions } from "@chakra-ui/react"

const success: UseToastOptions = {
  status: "success",
  position: "bottom-right",
  duration: 5000,
}

const warning: UseToastOptions = {
  status: "warning",
  position: "bottom-right",
  duration: 5000,
}

const error: UseToastOptions = {
  status: "error",
  position: "bottom-right",
  duration: 5000,
}

const defaultError: UseToastOptions = {
  status: "error",
  title: "An unexpected error occurred",
  description: "Something went wrong, please try again later",
  position: "bottom-right",
  duration: 5000,
}

export const toastBaseConfig = {
  success,
  warning,
  error,
  defaultError,
}
