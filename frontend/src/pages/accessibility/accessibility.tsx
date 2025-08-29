import { Breadcrumbs } from "@/components/breadcrumbs"
import { Box, Heading } from "@chakra-ui/react"
import { PageContainer } from "../../components/page-container"
import { AccessibilityPolicy } from "./components/accessibilitypolicy"

export const accessibility = () => {
  return (
    <PageContainer>
      <Box width="100%" textAlign="left" p="10" flexWrap="wrap">
        <Breadcrumbs
          previousSegment={"Home"}
          currentSegment={"Accessibility Statement"}
        ></Breadcrumbs>
        <Heading size="lg" m={10}>
          Accessibility Statement
        </Heading>
        <AccessibilityPolicy />
      </Box>
    </PageContainer>
  )
}
