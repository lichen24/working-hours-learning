import { useMediaQuery } from "@chakra-ui/react"
import { Box, Flex, Image, Link } from "@chakra-ui/react"
import forgotPassHero from "../../../assets/loginscreen.png"
import projectGateLogo from "../../../assets/project-gate-full-logo.svg"

export const ForgotPassImg = () => {
  const [isBigScreen] = useMediaQuery("(min-width: 1600px)")

  return (
    <Flex height="100vh">
      {isBigScreen && (
        <Box width="50vw" overflow="hidden" position="relative">
          <Image
            src={forgotPassHero}
            alt="Forgot password hero image"
            objectFit="cover"
            height="full"
          />
        </Box>
      )}

      {!isBigScreen && (
        <Link href="/">
          <Box top="16px" left="16px" position="absolute" overflow="hidden">
            <Image
              src={projectGateLogo}
              alt="Project Gate Logo"
              w="100%"
              overflow="hidden"
            />
          </Box>
        </Link>
      )}
    </Flex>
  )
}
