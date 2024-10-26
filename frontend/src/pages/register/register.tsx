import { Box, Text, Flex, Heading, Link, Button } from "@chakra-ui/react"
import { ForgotPassImg } from "../login/components/forgot-pass-img"
import { InputField } from "./components/inputfield"
import NameIcon from "../../assets/register-icon.png"
import LockIcon from "../../assets/lock.png"
import EmailIcon from "../../assets/sms.png"

export const Register = () => {
  return (
    <Box bg="white">
      <Flex justifyContent="space-between">
        <ForgotPassImg />

        <Flex
          border="#E9ECEF solid 1px"
          p="12"
          color="firma.shade"
          textAlign="center"
          flexDir="column"
          m="auto"
          fontWeight="500"
          gap="3"
        >
          <Heading color="black">Welcome to Project Gate!</Heading>
          <Text mt="-2" mb="3">
            Enter your details to register and continue with us.
          </Text>

          <Flex justifyContent="space-between" width="100%" gap="5">
            <InputField
              label="First Name"
              placeholder="First Name"
              type="text"
              icon={NameIcon}
            />
            <InputField
              label="Last Name"
              placeholder="Last Name"
              type="text"
              icon={NameIcon}
            />
          </Flex>

          <InputField
            label="E-mail"
            placeholder="Enter your School e-mail"
            type="email"
            icon={EmailIcon}
          />

          <InputField
            label="Password"
            placeholder="Enter your password"
            type="password"
            icon={LockIcon}
          />

          <InputField
            label="Re-Password"
            placeholder="Enter your password again"
            type="password"
            icon={LockIcon}
          />

          {/* TODO: add dropdown menus */}

          <Button width="100%" mt="10" p="6" h="56px" fontWeight="600">
            Register
          </Button>

          <Text mt="1">
            Already have an account?{" "}
            <Link href="/login" color="firma.main" textDecor="underline">
              Login
            </Link>
          </Text>
        </Flex>
      </Flex>
    </Box>
  )
}
