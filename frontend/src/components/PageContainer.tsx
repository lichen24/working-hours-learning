import React from "react"
import { Flex, useMediaQuery } from "@chakra-ui/react"

type PageContainerProps = {
  children: React.ReactNode
}

const PageContainer: React.FC<PageContainerProps> = ({ children }) => {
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
      minH="calc(100vh - 80px)" // 80px is the height of the navbar
      paddingBottom="10"
      margin={isLargerThanBreakpointWidth ? "0 auto" : "0"}
    >
      {children}
    </Flex>
  )
}

export default PageContainer
