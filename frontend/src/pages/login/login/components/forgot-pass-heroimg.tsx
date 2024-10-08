import { Box, Flex, Image, Heading, Link } from "@chakra-ui/react"
import forgotPasswordHero from "../../../../assets/forgot-pass-hero.png"
import projectGateLogo from "../../../../assets/project-gate-logo-forgotpass.png"
import theFirmaLogo from "../../../../assets/footer-thefirma.png"
import turkuAMKLogo from "../../../../assets/footer-turkuamk.png"

export const ForgotPassHeroImg = () => {
  return (
    <Box width="50vw" overflow="hidden" position="relative">
      <Image
        src={forgotPasswordHero}
        alt="Forgot password hero image"
        objectFit="cover"
        height="full"
      />

      <Link href="/">
        <Flex
          position="absolute"
          top="0"
          left="0"
          alignItems="center"
          p="10"
          filter="drop-shadow(4px 4px 4px rgba(0.8, 0.8, 0.8, 0.8))"
          flexDirection={{ base: "column", md: "row" }}
          textAlign={{ base: "center", md: "left" }}
        >
          <Image
            src={projectGateLogo}
            alt="Project Gate Logo"
            maxWidth={{ base: "48px", md: "64px" }}
            mb={{ base: "2", md: "0" }}
          />
          <Heading
            color="white"
            fontSize={{ base: "16px", md: "24px" }}
            fontWeight="500"
            p="2"
          >
            PROJECT <br /> GATE
          </Heading>
        </Flex>
      </Link>

      <Flex
        flexDirection={{ base: "column", md: "row" }}
        alignItems="center"
        justify="space-between"
        position="absolute"
        bottom="0"
        width="100%"
        p="10"
        filter="drop-shadow(4px 4px 4px rgba(0.8, 0.8, 0.8, 0.8))"
      >
        <Link href="/">
          <Image
            src={theFirmaLogo}
            maxWidth="160px"
            width="95%"
            alt="The Firma logo"
          />
        </Link>
        <Link href="https://www.tuas.fi/en/">
          <Image
            src={turkuAMKLogo}
            maxWidth="200px"
            width="95%"
            alt="TurkuAMK logo"
          />
        </Link>
      </Flex>
    </Box>
  )
}
