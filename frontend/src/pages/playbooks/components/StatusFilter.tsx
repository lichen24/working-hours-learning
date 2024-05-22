import React from "react"
import { Flex, Box, Text, Select, Icon, Center } from "@chakra-ui/react"
import { FaCode } from "react-icons/fa"

interface StatusFilterProps {
  setStatus: (status: string) => void
}

const StatusFilter: React.FC<StatusFilterProps> = ({ setStatus }) => {
  return (
    <Flex alignItems="center">
      <Center
        w="48px"
        h="48px"
        borderRadius="50%"
        bg="gray.100"
        border="1px solid"
        borderColor="gray.200"
        mr={[2, 4]}
        mb={[2, 0]}
      >
        <Icon as={FaCode} boxSize={4} color="black" />
      </Center>
      <Box>
        <Text fontSize="md" color="gray.500" mb={1}>
          Status Type
        </Text>
        <Select
          placeholder="Select..."
          size="lg"
          w="200px"
          onChange={(e) => setStatus(e.target.value)}
        >
          <option value="student">Student</option>
          <option value="intern">Intern</option>
        </Select>
      </Box>
    </Flex>
  )
}

export default StatusFilter
