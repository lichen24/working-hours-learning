import { Flex, Heading } from "@chakra-ui/react"
import { useRouter } from "@tanstack/react-router"
import { useEffect } from "react"
import { useAuth } from "../hooks/use-auth"
import { PageContainer } from "./page-container"

export const NotFound = () => {
  const router = useRouter()
  const { user } = useAuth()

  useEffect(() => {
    ;(async () => {
      if (!user) {
        await router.navigate({ to: "/login" })
        return
      }
    })()
  }, [])

  return (
    <PageContainer>
      <Flex
        height="calc(100vh - 80px)"
        justifyContent="center"
        alignItems="center"
      >
        <Heading>404 - Page Not Found</Heading>
      </Flex>
    </PageContainer>
  )
}
