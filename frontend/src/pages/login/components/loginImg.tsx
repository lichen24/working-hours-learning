import loginHeroImg from "@/assets/loginscreen.png"
import PGLogo from "@/assets/project-gate-full-logo.svg"
import { Box, Image, useMediaQuery } from "@chakra-ui/react"

export const LoginImg = () => {
  const [isBigScreen] = useMediaQuery("(min-width: 1920px)")

  return (
    <Box>
      {isBigScreen && (
        <Box minH="940px" w="960px">
          <Image
            src={loginHeroImg}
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

      {!isBigScreen && (
        <Box top="16px" left="16px" position="absolute">
          <Image src={PGLogo} alt="Project Gate Logo" w="100%" />
        </Box>
      )}
    </Box>
  )
}
