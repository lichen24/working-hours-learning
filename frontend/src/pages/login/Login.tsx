import { Heading, Text, Button } from "@chakra-ui/react"
import { useRouter } from "@tanstack/react-router"
import { isAuthenticated, signIn, signOut } from "../../utils/auth"

export default function Login() {
  const router = useRouter()

  return (
    <>
      <Heading>Login</Heading>
      {isAuthenticated() ? (
        <>
          <Text>Hello user!</Text>
          <Button
            onClick={async () => {
              signOut()
              router.invalidate()
            }}
          >
            Sign out
          </Button>
        </>
      ) : (
        <Button
          onClick={async () => {
            signIn()
            router.invalidate()
          }}
        >
          Sign in
        </Button>
      )}
    </>
  )
}
