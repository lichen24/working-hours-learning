import { useRouter } from "@tanstack/react-router"
import { useAuth } from "../../../hooks/use-auth"
import { useState } from "react"
import loginscreen from "../../../assets/loginscreen.png"
import { LoginHeader } from "./loginHeader"
import PGlogo from "../../../assets/project-gate-full-logo.svg"
import lock from "../../../assets/lock.png"
import sms from "../../../assets/sms.png"
import {
  HStack,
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
  useToast,
  InputGroup,
  InputLeftElement,
} from "@chakra-ui/react"

export const ResetPassword = () => {
  const { signIn } = useAuth()
  const toast = useToast()
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [bigScreen] = useMediaQuery("(min-width: 1920px)")
  const [smallScreen] = useMediaQuery("(max-width: 1919px)")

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
            w="960px"
            h="940px"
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
          alignItems="center"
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
            <Text color="firma.main" fontSize="20px" fontWeight="800">
              RESET PASSWORD
            </Text>
            <VStack as="form" align="stretch" w="440px" h="234px">
              <FormControl id="email">
                <FormLabel>Password</FormLabel>
                <InputGroup>
                  <InputLeftElement
                    pl="24px"
                    h="56px"
                    pointerEvents="none"
                    children={<Image src={sms} alt="SMS icon" />}
                  />
                  <Input
                    color="#8385A4"
                    pl="48px"
                    h="56px"
                    type="email"
                    placeholder="  Enter your new password"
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
                  />
                </InputGroup>
              </FormControl>
              <FormControl id="password">
                <FormLabel>Confirm Password</FormLabel>
                <InputGroup>
                  <InputLeftElement
                    pl="24px"
                    h="56px"
                    pointerEvents="none"
                    children={<Image src={lock} alt="LOCK icon" />}
                  />
                  <Input
                    color="#8385A4"
                    pl="48px"
                    h="56px"
                    type="password"
                    placeholder="  Confirm your new password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    borderRadius="150px"
                    fontSize="16px"
                    fontWeight="500"
                    backgroundColor="#E9ECEF"
                    border="1px solid"
                    borderColor="#F8F9FA"
                    gap="12px"
                    mb="16px"
                  />
                </InputGroup>
              </FormControl>
            </VStack>
            <VStack>
              <Link fontWeight="500" color="#6473FF" href="/">
                <Button
                  w="440px"
                  fontSize="16px"
                  fontWeight="600"
                  h="56px"
                  borderRadius="110px"
                  type="button"
                  bg="#6473FF"
                  color="#E9ECEF"
                  onClick={async () => {}}
                >
                  Reset Password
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
