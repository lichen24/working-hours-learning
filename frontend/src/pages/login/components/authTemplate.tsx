import logo from "../../../assets/project-gate-full-logo.svg"
import {
  HStack,
  Button,
  Box,
  Flex,
  Center,
  Image,
  Heading,
  Text,
  Tabs,
  TabList,
  Tab,
  FormControl,
  FormLabel,
  Input,
  VStack,
  Link,
  useMediaQuery,
} from "@chakra-ui/react"
import loginscreen from "../../../assets/loginscreen.png"
import { AuthFormProps } from "../../../types/authForm"

export const AuthForm = ({
  title,
  subtitle,
  fields,
  submitButtonText,
  onSubmit,
  additionalLink,
  resetPasswordLink,
}: AuthFormProps) => {
  // TODO PG SVG LOGO NEEDS FIXING
  // TODO add 20x20 logos to email and password forms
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
          <Image src={logo} alt="Logo" w="100%" />
        </Box>
      )}
      <Center w={bigScreen ? "50%" : "100%"} h="100%">
        <Box
          w="520px"
          h="auto"
          display="flex"
          justifyContent="center"
          alignItems="center"
          border="1px solid"
          borderColor="#E9ECEF"
          borderRadius="md"
          p={8}
        >
          <VStack w="440px" spacing={4} align="stretch">
            <Heading alignSelf="center" color="#2B2E48">
              {title}
            </Heading>
            <Text alignSelf="center" color="#8385A4" fontWeight="500">
              {subtitle}
            </Text>

            <Tabs isFitted variant="line">
              <TabList mb="1em">
                <Tab fontWeight="bold">Project Gate 2.0</Tab>
                <Tab fontWeight="600" color="#8385A4">
                  Varaus App
                </Tab>
              </TabList>
            </Tabs>

            <VStack as="form" onSubmit={onSubmit} spacing={4} align="stretch">
              {fields.map((field) => (
                <FormControl key={field.id} id={field.id}>
                  <FormLabel>{field.label}</FormLabel>
                  <Input
                    type={field.type}
                    placeholder={field.placeholder}
                    borderRadius="full"
                    fontSize="16px"
                    fontWeight="500"
                    backgroundColor="#E9ECEF"
                    value={field.value}
                    onChange={field.onChange}
                    {...field.props}
                  />
                  {field.id === "password" && resetPasswordLink && (
                    <HStack justify="flex-end" mt={1}>
                      <Link
                        fontSize="16px"
                        fontWeight="600"
                        color="#6473FF"
                        href={resetPasswordLink.href}
                      >
                        {resetPasswordLink.text}
                      </Link>
                    </HStack>
                  )}
                </FormControl>
              ))}
              <Button
                type="submit"
                size="lg"
                bg="#6473FF"
                color="#E9ECEF"
                _hover={{ bg: "#4F5AD8" }}
              >
                {submitButtonText}
              </Button>
              {additionalLink && (
                <Text textAlign="center" mt={2} fontWeight="500">
                  <Link color="#6473FF" href={additionalLink.href}>
                    {additionalLink.text}
                  </Link>
                </Text>
              )}
            </VStack>
          </VStack>
        </Box>
      </Center>
    </Flex>
  )
}
