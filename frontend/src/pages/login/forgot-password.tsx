import { Box, Text, Flex, Image, Heading, Button, Link } from "@chakra-ui/react"
import forgotPasswordHero from "../../assets/forgot-pass-hero.png"
import { EmailInputField } from "./login/components/Email-input"

export const ForgotPassword = () => {
  return (
    <Box bg="white">
      <Flex justifyContent={"space-between"} height="100vh">
        <Box
          justifyContent={"flex-start"}
          width="50vw"
          overflow="hidden"
          backgroundColor="grey"
        >
          <Image
            src={forgotPasswordHero}
            alt="Forgot password hero image"
            objectFit="cover"
            height="full"
          />
        </Box>

        <Box
          justifyContent={"flex-end"}
          alignContent="center"
          textAlign="center"
          margin="auto"
          border="#E9ECEF solid 1px"
          p="12"
          color="firma.shade"
        >
          <Heading color="black">Welcome Back!</Heading>
          <Text mt="2">Enter your details to login succesfully</Text>
          <Text mt="8">
            Enter your registered email to get reset password link.
          </Text>

          <Text textAlign="left" color="black" mt="4">
            E-mail
            <Text display="inline" color="firma.red">
              *
            </Text>
          </Text>

          <EmailInputField />

          <Button width="100%" mt="8" p="6">
            Get link
          </Button>

          <Text mt="4">
            Already have an account?{" "}
            <Link href="/login" color="firma.main" textDecor="underline">
              Login
            </Link>
          </Text>
        </Box>
      </Flex>
    </Box>
  )
}
