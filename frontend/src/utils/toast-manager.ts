import { toastBaseConfig } from "@/config/toast"
import { CreateToastFnReturn, UseToastOptions } from "@chakra-ui/react"
import { isAxiosError } from "axios"
import { HttpErrorStatusCode } from "./error-status-codes"

let toastInstance: CreateToastFnReturn | null = null

export const registerGlobalToast = (toastFn: CreateToastFnReturn) => {
  toastInstance = toastFn
}

const showGlobalToast = (options: UseToastOptions) => {
  if (!toastInstance) {
    console.warn("Toast is not initialized")
    return
  }

  toastInstance(options)
}

let lastToastTime = 0
const TOAST_COOLDOWN = 2000 // 2 seconds

export const displayErrorToast = (
  error: unknown,
  errorMap: Partial<Record<HttpErrorStatusCode, UseToastOptions>> | null,
  defaultError?: UseToastOptions
) => {
  const now = Date.now()

  if (now - lastToastTime > TOAST_COOLDOWN) {
    lastToastTime = now

    if (isAxiosError(error)) {
      const isCaught = !!errorMap?.[error.status as HttpErrorStatusCode]

      if (!isCaught) {
        showGlobalToast(
          defaultError
            ? { ...toastBaseConfig.error, ...defaultError }
            : toastBaseConfig.defaultError
        )
        return
      }

      showGlobalToast({
        ...toastBaseConfig.error,
        ...errorMap[error.status as HttpErrorStatusCode],
      })
      return
    }

    showGlobalToast(
      defaultError
        ? { ...toastBaseConfig.error, ...defaultError }
        : toastBaseConfig.defaultError
    )
  }
}
