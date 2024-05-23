import React, { useState } from "react"
import {
  Box,
  Flex,
  Heading,
  Text,
  Divider,
  VStack,
  useBreakpointValue,
} from "@chakra-ui/react"
import PageContainer from "../../components/PageContainer"
import PlaybookTerms from "./components/PlaybookTerms"
import StatusFilter from "./components/StatusFilter"

const Playbooks: React.FC = () => {
  const [status, setStatus] = useState("")
  const isSmallScreen = useBreakpointValue({ base: true, md: false })

  return (
    <PageContainer>
      <Box maxW={"1000px"} p={[4, 6]}>
        {isSmallScreen ? (
          <VStack spacing={4} mb={4}>
            <Heading fontSize={["xl", "2xl", "3xl"]} textAlign="center">
              Playbook (Spring – 2024)
            </Heading>
            <StatusFilter setStatus={setStatus} />
          </VStack>
        ) : (
          <Flex
            justifyContent="space-between"
            alignItems="center"
            mb={4}
            paddingTop={"100px"}
          >
            <Heading>Playbook (Spring – 2024)</Heading>
            <StatusFilter setStatus={setStatus} />
          </Flex>
        )}
        <Divider borderColor="firma.shade" mb={4} />
        <Text fontSize={["md", "lg"]} color="firma.shade" mb={4}>
          DESCRIPTION
        </Text>
        <Text mb={4}>
          In order to proceed with addition of your working hours, you are
          required to fill up playbook as per period/session and level
          instructed by your teacher.
        </Text>
        <Text fontSize={["md", "lg"]} color="firma.shade" mb={4}>
          INSTRUCTIONS
        </Text>
        <Text mb={4}>
          Tick all boxes after reading through all sections of the playbook and
          click on submit.
        </Text>
        <Divider borderColor="firma.shade" mb={4} />

        {/* Playbook terms */}
        <PlaybookTerms status={status} />
      </Box>
    </PageContainer>
  )
}

export default Playbooks
