import { Heading, Box, Text} from "@chakra-ui/react"
import { PageContainer } from "../../components/page-container"
import { PrivacyPolicy } from "./components/privacypolicy"

export const privacy = () => {
    return (
      <PageContainer>
        <Box
        width="100%"
        textAlign="left"
        p="10"
        flexWrap="wrap"
        >
            <Heading size="lg" mb={5}>
            Privacy Policy
            </Heading>
            <PrivacyPolicy />
        </Box>
      </PageContainer>
    )
  }