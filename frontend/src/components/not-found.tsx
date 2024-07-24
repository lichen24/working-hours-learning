import { Flex, Heading } from "@chakra-ui/react"
import { useRouter } from "@tanstack/react-router"

import { PageContainer } from "./page-container"
import { useAuth } from "../hooks/use-auth"
import { useEffect } from "react"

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
        h={"100vh"}
        justify={"center"}
        align={"center"}
        flexDirection={"column"}
        gap={8}
      >
        <Heading>404 - Haettua sivua ei löydetty</Heading>
      </Flex>
    </PageContainer>
  )
}
