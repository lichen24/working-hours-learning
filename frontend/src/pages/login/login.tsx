import { displayErrorToast } from "@/utils/toast-manager"
import {
  Box,
  Button,
  Center,
  Flex,
  FormControl,
  FormLabel,
  Grid,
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
  VStack,
} from "@chakra-ui/react"
import { HttpStatusCode } from "axios"
import { FormEvent, useState } from "react"
import lock from "../../assets/lock.png"
import sms from "../../assets/sms.png"
import { useAuth } from "../../hooks/use-auth"
import { LoginHeader } from "./components/loginHeader"
import { Sideimage } from "./components/sideimage"
import firmalogodark from "../../assets/firmaLogoDark.png"
import turkuamklogodark from "../../assets/TURKU_AMK_logo.png"
import PGlogo from "../../assets/project-gate-small-logo.svg"
export const Login = () => {
  const { signIn } = useAuth()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [bigScreen] = useMediaQuery("(min-width: 1480px)")
  const [smallScreen] = useMediaQuery("(max-width: 1479px)")
  const [tabIndex, setTabIndex] = useState(0)

  const login = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    try {
      // TODO: Temporary admin login logic, refactor later
      await signIn(email, password, tabIndex === 1)
    } catch (error) {
      displayErrorToast(error, {
        [HttpStatusCode.BadRequest]: {
          title: "Login failed",
          description: "Please enter both your email and password",
        },
        [HttpStatusCode.Unauthorized]: {
          title: "Login failed",
          description: "Please check your credentials and try again",
        },
        [HttpStatusCode.Forbidden]: {
          title: "Email not confirmed",
          description: "Please confirm your email to continue",
        },
        [HttpStatusCode.NotFound]: {
          title: "Login failed",
          description: "Please check your credentials and try again",
        },
      })
    }
  }

  return (
    <Flex w="100%" maxW="1920px" h="1440px">
      {bigScreen && (
        <Box>
          <Sideimage />
        </Box>
      )}
      {!bigScreen && (
        <Link href="login">
          <Image
            src={PGlogo}
            alt="Project Gate Logo"
            position="absolute"
            top="40px"
            left="60px"
            w="200px"
            h="auto"
          />
        </Link>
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
                        tabIndex === 1
                          ? "Enter your school e-mail"
                          : "Enter your school e-mail"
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
                {!bigScreen && (
                  <Grid templateColumns="repeat(2, 1fr)" gap="15px">
                    <Link href="https://thefirma.fi" isExternal>
                      <Image src={firmalogodark} alt="The Firma Logo" />
                    </Link>
                    <Link href="https://www.turkuamk.fi" isExternal>
                      <Image src={turkuamklogodark} alt="Turku AMK Logo" />
                    </Link>
                  </Grid>
                )}

                {import.meta.env.MODE === "development" && (
                  <>
                    <Button
                      type="button"
                      onClick={async () => {
                        await signIn("some@edu.turkuamk.fi", "password", false)
                      }}
                    >
                      Login - DEBUG BTN
                    </Button>
                    <Button
                      type="button"
                      onClick={async () => {
                        await signIn("admin@turkuamk.fi", "password", true)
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
    </Flex>
  )
}
