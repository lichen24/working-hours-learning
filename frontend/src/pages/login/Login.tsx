import { Flex, Button } from "@chakra-ui/react"
import { useRouter } from "@tanstack/react-router"
import { signIn } from "../../utils/auth"

export default function Login() {
  const router = useRouter()

  return (
    <Flex w={"full"} h={"100vh"} justifyContent={"center"} align={"center"}>
      <Button
        onClick={async () => {
          signIn()
          router.invalidate()
        }}
      >
        Login - DEBUG BTN
      </Button>
    </Flex>
  )
}
