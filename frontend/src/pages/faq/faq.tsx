import { Box} from "@chakra-ui/react"
import { PageContainer } from "../../components/page-container"
import { FAQs } from "./components/faq-page"

export const faq = () => {
    return (
      <PageContainer>
        <Box
        width="100%"
        textAlign="left"
        p="10"
        flexWrap="wrap"
        >
           
            <FAQs />
        </Box>
      </PageContainer>
    )
  }