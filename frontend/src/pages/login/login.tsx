import { useRouter } from "@tanstack/react-router"
import { useAuth } from "../../hooks/use-auth"
import { AuthForm } from "./components/authTemplate"
import { AuthFormProps } from "../../types/authForm"
import { Flex, Button } from "@chakra-ui/react"

export const Login = () => {
  const { signIn } = useAuth()
  const router = useRouter()
  // TODO LOGIC

  const handleSubmit: AuthFormProps["onSubmit"] = (e) => {
    e.preventDefault()
    console.log("login submit")
  }

  const authFormProps = {
    title: "Welcome Back!",
    subtitle: "Enter your details to login successfully",
    fields: [
      {
        id: "email",
        label: "E-mail",
        type: "email",
        placeholder: "Enter your school e-mail",
      },
      {
        id: "password",
        label: "Password",
        type: "password",
        placeholder: "Enter your password",
      },
    ],
    submitButtonText: "Login",
    onSubmit: handleSubmit,
    resetPasswordLink: { text: "Forgot Password?", href: "#" },
    additionalLink: {
      text: "Don't have an account? Register",
      href: "#",
    },
  }
  //DEBUG BUTTONI =>>
  return (
    <>
      <AuthForm {...authFormProps} />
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
    </>
  )
}
