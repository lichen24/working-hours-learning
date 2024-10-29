import { useState } from "react"
import loginscreen from "../../../assets/loginscreen.png"
import { LoginHeader } from "./loginHeader"
import PGlogo from "../../../assets/project-gate-full-logo.svg"
import sms from "../../../assets/sms.png"
import {
  Button,
  Box,
  Flex,
  Center,
  Image,
  Text,
  FormControl,
  FormLabel,
  Input,
  VStack,
  Link,
  useMediaQuery,
  InputGroup,
  InputLeftElement,
} from "@chakra-ui/react"

export const forgotPassword = () => {
  const [email, setEmail] = useState("")
  const [bigScreen] = useMediaQuery("(min-width: 1600px)")
  const [smallScreen] = useMediaQuery("(max-width: 1600px)")

  return (
    <Flex w="100%" maxW="1920px" h="940px">
      {bigScreen && (
        <Box display={{ base: "none", md: "block" }} w="50%" h="100%">
          <Image
            src={loginscreen}
            alt="A person with their face obscured is sitting in front of a laptop with lines of code on the screen,
              indicating they are programming. The environment suggests a modern 
              office setting with reflections of code on the glass surface behind them. There is also a disposable coffee cup on the table,
              adding to the work environment ambiance."
            w="100%"
            h="100%"
            objectFit="cover"
          />
        </Box>
      )}
      {smallScreen && (
        <Box position="absolute" top="16px" left="16px">
          <Image src={PGlogo} alt="Project Gate Logo" w="100%" />
        </Box>
      )}
      <Center w={bigScreen ? "50%" : "100%"} h="100%">
        <Box
          w="520px"
          h="auto"
          minHeight="643px"
          position="absolute"
          top="148px"
          pt="40px"
          display="flex"
          border="1px solid"
          justifyContent="center"
          borderColor="#E9ECEF"
        >
          <Box
            w="100%"
            maxW="440px"
            h="auto"
            display="flex"
            gap="40px"
            flexDirection="column"
            alignItems="center"
          >
            <LoginHeader />
            <Text fontSize="16px" fontWeight="500" color="#8385A4">
              Enter your registered email to get reset password link.
            </Text>
            <VStack as="form" align="stretch" w="440px" h="100px">
              <FormControl id="email">
                <FormLabel>E-mail</FormLabel>
                <InputGroup>
                  <InputLeftElement
                    pl="24px"
                    h="56px"
                    pointerEvents="none"
                    children={<Image src={sms} alt="SMS icon" />}
                    mt="10px"
                  />
                  <Input
                    color="#8385A4"
                    pl="48px"
                    h="56px"
                    type="email"
                    placeholder="  Enter your school e-mail"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    borderRadius="150px"
                    fontSize="16px"
                    fontWeight="500"
                    backgroundColor="#E9ECEF"
                    border="1px solid"
                    borderColor="#F8F9FA"
                    gap="12px"
                    mb="16px"
                    mt="10px"
                  />
                </InputGroup>
              </FormControl>
            </VStack>
            <VStack>
              <Link href="/reset-password">
                <Button
                  w="440px"
                  fontSize="16px"
                  fontWeight="600"
                  h="56px"
                  borderRadius="110px"
                  type="button"
                  bg="#6473FF"
                  color="#E9ECEF"
                >
                  Get Link
                </Button>
              </Link>
              <Text
                textAlign="center"
                color="#8385A4"
                fontWeight="500"
                fontSize="16px"
                mt="16px"
              >
                Already have an account?{" "}
                <Link fontWeight="500" color="#6473FF" href="/login">
                  Login
                </Link>
              </Text>
            </VStack>
          </Box>
        </Box>
      </Center>
    </Flex>
  )
}
