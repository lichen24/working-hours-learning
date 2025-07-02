import { toastBaseConfig } from "@/config/toast"
import { invokeGlobalSignOut } from "@/contexts/auth"
import { displayErrorToast } from "@/utils/toast-manager"
import axios, { HttpStatusCode, isAxiosError } from "axios"

const SERVER_BASE_URL = import.meta.env.VITE_SERVER_BASE_URL

export const API = axios.create({
  baseURL: SERVER_BASE_URL,
  withCredentials: true,
})

API.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (isAxiosError(error) && error.status === HttpStatusCode.Unauthorized) {
      // Login route throws 401 if the password is wrong,
      // so let's ignore the route to avoid showing the "session expired" toast.
      if (error.config?.url?.includes("/login")) return Promise.reject(error)

      displayErrorToast(error, {
        [HttpStatusCode.Unauthorized]: {
          ...toastBaseConfig.error,
          title: "Session expired",
          description: "Your session has expired, please sign in again",
        },
      })

      await invokeGlobalSignOut()
    }

    return Promise.reject(error)
  }
)
