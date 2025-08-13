import { Breadcrumbs } from "@/components/breadcrumbs"
import { Box, Heading } from "@chakra-ui/react"
import { PageContainer } from "../../components/page-container"
import { PrivacyPolicy } from "./components/privacypolicy"

export const privacy = () => {
  return (
    <PageContainer>
      <Box width="100%" textAlign="left" p="10" flexWrap="wrap">
        <Breadcrumbs
          previousSegment={"Home"}
          currentSegment={"Privacy Policy"}
        ></Breadcrumbs>
        <Heading size="lg" m={10}>
          Privacy Policy
        </Heading>
        <PrivacyPolicy />
      </Box>
    </PageContainer>
  )
}
