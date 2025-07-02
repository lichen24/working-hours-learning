import { Flex, Heading, Text } from "@chakra-ui/react"
import { PageContainer } from "./page-container"

export const Error = () => {
  return (
    <PageContainer>
      <Flex
        flex="1"
        justifyContent="center"
        alignItems="center"
        flexDirection="column"
        rowGap="2rem"
        paddingX="1rem"
      >
        <Heading textAlign="center">Something went wrong</Heading>
        <Text textAlign="center">
          An unexpected error occured while loading the page. Please try again
          later.
        </Text>
      </Flex>
    </PageContainer>
  )
}
