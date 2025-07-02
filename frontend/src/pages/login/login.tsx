import {
  Box,
  Button,
  Center,
  Flex,
  FormControl,
  FormLabel,
  HStack,
  Image,
  Input,
  InputGroup,
  InputLeftElement,
  Link,
  Tab,
  TabList,
  Tabs,
  Text,
  useMediaQuery,
  useToast,
  VStack,
} from "@chakra-ui/react"
import { useRouter } from "@tanstack/react-router"
import { FormEvent, useEffect, useState } from "react"
import lock from "../../assets/lock.png"
import loginscreen from "../../assets/loginscreen.png"
import PGlogo from "../../assets/project-gate-full-logo.svg"
import sms from "../../assets/sms.png"
import { ErrorMessage } from "../../components/error-message"
import { useAuth } from "../../hooks/use-auth"
import { LoginHeader } from "./components/loginHeader"

export const Login = () => {
  const { signIn } = useAuth()
  const toast = useToast()
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [bigScreen] = useMediaQuery("(min-width: 1920px)")
  const [smallScreen] = useMediaQuery("(max-width: 1919px)")
  const [openModal, setOpenModal] = useState(false)
  const [tabIndex, setTabIndex] = useState(0)

  const login = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    // FIXME: Matteus - I will refactor this in @feat/graceful-errors
    try {
      await signIn(email, password, tabIndex === 1) // Temporary admin login logic, refactor later
      await router.invalidate()
    } catch (error) {
      // localStorage.setItem("openModal", "true")
      toast({
        title: "Unexpected error",
        description: "Something went wrong, please try again later.",
        status: "error",
        duration: 9000,
        isClosable: true,
      })
    }
  }

  // Open the modal even when the page is refreshed by utilizing local storage
  useEffect(() => {
    const shouldOpen = localStorage.getItem("openModal")

    if (shouldOpen === "true") {
      setOpenModal(true)
      localStorage.removeItem("openModal")
    }
  }, [])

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
            <Tabs
              isFitted
              variant="line"
              minW="440px"
              index={tabIndex}
              onChange={setTabIndex}
            >
              <TabList gap="8px">
                <Tab fontWeight="600" fontSize="16px">
                  Project Gate 2.0
                </Tab>
                <Tab fontWeight="600" fontSize="16px" color="#8385A4">
                  Admin login
                </Tab>
              </TabList>
            </Tabs>
            <form onSubmit={login}>
              <VStack align="stretch" w="440px" h="234px">
                <FormControl id="email">
                  <FormLabel>E-mail</FormLabel>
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
                      placeholder={
                        tabIndex === 1 ? "Enter your school e-mail" : "Enter your school e-mail"
                      }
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
                  <FormLabel>Password</FormLabel>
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
                      placeholder="Enter your password"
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
                  <HStack justify="flex-end">
                    <Link
                      fontSize="16px"
                      fontWeight="600"
                      color="#6473FF"
                      href="/forgot-password"
                    >
                      Forgot Password
                    </Link>
                  </HStack>
                </FormControl>
              </VStack>

              <VStack>
                <Button
                  w="440px"
                  fontSize="16px"
                  fontWeight="600"
                  h="56px"
                  borderRadius="110px"
                  type="submit"
                  bg="#6473FF"
                  color="#E9ECEF"
                >
                  Login
                </Button>
                <Text
                  textAlign="center"
                  color="#8385A4"
                  fontWeight="500"
                  fontSize="16px"
                  mt="16px"
                >
                  Don't have an account?{" "}
                  <Link fontWeight="500" color="#6473FF" href="/register">
                    Register
                  </Link>
                </Text>
                {import.meta.env.MODE === "development" && (
                  <>
                    <Button
                      type="button"
                      onClick={async () => {
                        await signIn("some@edu.turkuamk.fi", "password", false)
                        await router.invalidate()
                      }}
                    >
                      Login - DEBUG BTN
                    </Button>
                    <Button
                      type="button"
                      onClick={async () => {
                        await signIn("superadmin@turkuamk.fi", "password", true)
                        await router.invalidate()
                      }}
                    >
                      ADMIN - DEBUG BTN
                    </Button>
                  </>
                )}
              </VStack>
            </form>
          </Box>
        </Box>
      </Center>
      {/* Modal for error message */}
      {openModal && (
        <ErrorMessage
          title="Login failed"
          description="Username or password incorrect. Please try again."
          closeModal={setOpenModal}
          w="440px"
        />
      )}
    </Flex>
  )
}
