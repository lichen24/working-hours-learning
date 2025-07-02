import { Button, Flex, Heading, Link } from "@chakra-ui/react"
import { PageContainer } from "./page-container"

export const NotFound = () => {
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
        <Heading textAlign="center">Page Not Found</Heading>
        <Link href="/">
          <Button>Go to home page</Button>
        </Link>
      </Flex>
    </PageContainer>
  )
}
