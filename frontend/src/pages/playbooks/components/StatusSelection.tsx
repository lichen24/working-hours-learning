import React from "react"
import { Box, Button, Text, Divider, Flex } from "@chakra-ui/react"

interface StatusSelectionProps {
  onSelectStatus: (status: string) => void
}

const StatusSelection: React.FC<StatusSelectionProps> = ({
  onSelectStatus,
}) => {
  return (
    <Box>
      <Text fontSize={["md", "lg"]} color="firma.shade" mb={4}>
        DESCRIPTION
      </Text>
      <Text mb={4}>
        In order to proceed with addition of your working hours, you are
        required to fill up playbook as per period/session and status instructed
        by your teacher.
      </Text>
      <Divider borderColor="firma.shade" mb={4} />

      <Text fontSize={["md", "lg"]} color="firma.shade" mb={8}>
        PLEASE CHOOSE YOUR STATUS
      </Text>

      <Flex justify="center" wrap="wrap" gap={4}>
        <Button
          colorScheme="firma.main"
          flex="1"
          minW="300px"
          h="150px"
          fontSize="1.2em"
          fontWeight="bold"
          borderRadius="10px"
          onClick={() => onSelectStatus("student")}
        >
          STUDENT
        </Button>
        <Button
          colorScheme="firma.main"
          flex="1"
          minW="300px"
          h="150px"
          fontSize="1.2em"
          fontWeight="bold"
          borderRadius="10px"
          onClick={() => onSelectStatus("intern")}
        >
          INTERN
        </Button>
      </Flex>
    </Box>
  )
}

export default StatusSelection
