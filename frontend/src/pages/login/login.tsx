import { Flex, Button } from "@chakra-ui/react"
import { useRouter } from "@tanstack/react-router"

import { useAuth } from "../../hooks/use-auth"

export const Login = () => {
  const router = useRouter()
  const { signIn } = useAuth()

  return (
    <Flex w={"full"} h={"100vh"} justifyContent={"center"} align={"center"}>
      <Button
        onClick={async () => {
          await signIn("some@edu.turkuamk.fi", "password")
          await router.invalidate()
        }}
      >
        Login - DEBUG BTN
      </Button>
    </Flex>
  )
}
