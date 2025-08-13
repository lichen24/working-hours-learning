import { Box, Image, Link } from "@chakra-ui/react"
import loginscreen from "../../../assets/loginscreen.png"
import PGlogo from "../../../assets/project-gate-small-logo.svg"
import firmalogo from "../../../assets/firmaLogoBright.png"
import turkuamklogo from "../../../assets/TURKU_AMK_logo_nega.png"

export const Sideimage = () => {
  return (
    <Box
      bgImage={loginscreen}
      w="960px"
      h="1440px"
      aria-label="A woman wearing glasses is focused on her work at a laptop in a dimly lit room. 
      Transparent screens displaying colorful lines of code hover in the air around her, 
      suggesting a high-tech or futuristic programming environment. 
      A coffee cup and papers are on the desk, adding to the impression of a late-night coding session."
    >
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
      <Link href="https://thefirma.fi" isExternal>
        <Image
          src={firmalogo}
          alt="The Firma Logo"
          position="absolute"
          bottom="540px"
          left="60px"
          w="150px"
          h="auto"
        />
      </Link>
      <Link href="https://www.turkuamk.fi" isExternal>
        <Image
          src={turkuamklogo}
          alt="Turku AMK Logo"
          position="absolute"
          bottom="540px"
          left="700px"
          w="150px"
          h="auto"
        />
      </Link>
    </Box>
  )
}
