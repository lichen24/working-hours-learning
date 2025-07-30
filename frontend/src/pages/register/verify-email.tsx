import { userAPI } from "@/services/API/user"
import { Button, Center, Spinner, Text, VStack } from "@chakra-ui/react"
import { useRouter } from "@tanstack/react-router"
import { useEffect, useState } from "react"

export const VerifyEmail = () => {
  const params = new URLSearchParams(window.location.search)
  const token = params.get("token")

  const [status, setStatus] = useState<"loading" | "success" | "error">(
    "loading"
  )
  const router = useRouter()

  useEffect(() => {
    if (!token) return
    const confirmEmail = async () => {
      try {
        await userAPI.confirmEmail(token)
        setStatus("success")
      } catch {
        setStatus("error")
      }
    }

    confirmEmail()
  }, [token])

  return (
    <Center minH="100vh" p={4}>
      <VStack spacing={6}>
        {status === "loading" && (
          <>
            <Spinner size="xl" />
            <Text>Confirming your email...</Text>
          </>
        )}

        {status === "success" && (
          <>
            <Text fontSize="xl" fontWeight="bold" color="green.500">
              Your email has been confirmed!
            </Text>
            <Button
              colorScheme="blue"
              onClick={() => router.navigate({ to: "/login" })}
            >
              Login
            </Button>
          </>
        )}

        {status === "error" && (
          <>
            <Text fontSize="xl" fontWeight="bold" color="red.500">
              Email confirmation failed or the link is invalid/expired.
            </Text>
            <Button
              colorScheme="blue"
              onClick={() => router.navigate({ to: "/login" })}
            >
              Go to Home
            </Button>
          </>
        )}
      </VStack>
    </Center>
  )
}
