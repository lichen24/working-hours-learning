import { Heading, Box, Text} from "@chakra-ui/react"
import { PageContainer } from "../../components/page-container"
import { AccessibilityPolicy } from "./components/accessibilitypolicy"


export const accessibility = () => {
    return (
      <PageContainer>
        <Box
        width="100%"
        textAlign="left"
        p="10"
        flexWrap="wrap"
        >
            <Heading size="lg" mb={5}>
            Accessibility Policy
            </Heading>
            <AccessibilityPolicy />
        </Box>
      </PageContainer>
    )
  }