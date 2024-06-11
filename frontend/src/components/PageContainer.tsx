import React from "react"
import { Flex, useMediaQuery } from "@chakra-ui/react"

export const PageContainer = ({ children }: { children: React.ReactNode }) => {
  // On large screens add margins to center the content
  const breakpointWidth: number = 1520
  const mediaQuery: string = `(min-width: ${breakpointWidth}px)`
  const [isLargerThanBreakpointWidth]: boolean[] = useMediaQuery(mediaQuery)

  return (
    <Flex
      flexDirection="column"
      alignItems="center"
      width="100%"
      maxWidth="1520px"
      minH="calc(100vh - 80px)" // subtract height of the navbar
      paddingBottom="10"
      margin={isLargerThanBreakpointWidth ? "0 auto" : "0"}
    >
      {children}
    </Flex>
  )
}
