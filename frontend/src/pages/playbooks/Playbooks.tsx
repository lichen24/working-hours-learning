import React, { useState } from "react"
import { Container, Heading, Text, Divider } from "@chakra-ui/react"
import PlaybookTerms from "./components/PlaybookTerms"
import StatusSelection from "./components/StatusSelection"

const Playbooks: React.FC = () => {
  const [status, setStatus] = useState<string | null>(null)

  const handleStatusSelect = (selectedStatus: string) => {
    setStatus(selectedStatus)
  }

  return (
    <Container maxW="container.xl" minH="90vh" mt="100px">
      <Heading as="h1" mb={6}>
        Playbook (Spring 2024)
      </Heading>
      {!status ? (
        <StatusSelection onSelectStatus={handleStatusSelect} />
      ) : (
        <Container maxW="container.xl" ml="-10px">
          <Heading
            fontSize={["md", "lg"]}
            color="firma.main"
            mb={8}
            textAlign="right"
          >
            Status: {status.charAt(0).toUpperCase() + status.slice(1)}
          </Heading>

          <Text fontSize={["md", "lg"]} color="firma.shade" mb={4}>
            INSTRUCTIONS
          </Text>
          <Text mb={4}>
            Tick all boxes after reading through all sections of the playbook
            and click on submit.
          </Text>
          <Divider borderColor="firma.shade" mb={6} />

          <PlaybookTerms status={status} />
        </Container>
      )}
    </Container>
  )
}

export default Playbooks
