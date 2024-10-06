import { EmailIcon } from "@chakra-ui/icons"
import {
  Box,
  Text,
  Flex,
  Image,
  Input,
  Icon,
  InputGroup,
  InputLeftElement,
  Heading,
  Button,
  Link,
} from "@chakra-ui/react"
// import forgotPasswordHero from "../../assets/forgot-password-hero.png"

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
            //  src={forgotPasswordHero}
            //  alt="Forgot password hero image"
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
          lineHeight="24px"
          objectFit="cover"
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

          <InputGroup mt="2">
            <InputLeftElement
              pointerEvents="none"
              color="gray.400"
              height="100%"
              display="flex"
              justifyContent="center"
              alignItems="center"
              ml="2"
            >
              <Icon as={EmailIcon} />
            </InputLeftElement>
            <Input
              placeholder="Enter yor school e-mail"
              variant="filled"
              bg="#F8F9FA"
              borderRadius={"full"}
              size="lg"
              fontSize="16px"
            />
          </InputGroup>

          <Button width="100%" mt="8" p="6">
            Get Link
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
