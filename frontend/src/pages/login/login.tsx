import { useRouter } from "@tanstack/react-router"
import { useAuth } from "../../hooks/use-auth"
import { AuthForm } from "./components/authTemplate"
import { AuthFormProps } from "../../types/authForm"
import { Flex, Button, useToast } from "@chakra-ui/react"
import { useState } from "react"

export const Login = () => {
  const { signIn } = useAuth()
  const toast = useToast()
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const handleSubmit: AuthFormProps["onSubmit"] = async (e) => {
    e.preventDefault()
    try {
      const success = await signIn(email, password)
      if (success) {
        console.log("SUCCESSS YASSSSS")
        await router.invalidate()
      } else {
        toast({
          title: "Login failed",
          description: "Please double check your credentials and try again.",
          status: "error",
          duration: 9000,
          isClosable: true,
        })
      }
    } catch (error) {
      console.error("Login failed:", error)
      toast({
        title: "Unexpected error",
        description: "Something went wrong, please try again later.",
        status: "error",
        duration: 9000,
        isClosable: true,
      })
    }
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
        value: email,
        onChange: (e: React.ChangeEvent<HTMLInputElement>) =>
          setEmail(e.target.value),
      },
      {
        id: "password",
        label: "Password",
        type: "password",
        placeholder: "Enter your password",
        value: password,
        onChange: (e: React.ChangeEvent<HTMLInputElement>) =>
          setPassword(e.target.value),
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
      <Flex w={"full"} justifyContent={"center"} align={"center"}>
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
