import {
  Box,
  Flex,
  Heading,
  Input,
  Table,
  Tbody,
  Td,
  Text,
  Tr,
} from "@chakra-ui/react"

export const EditInfoBox = () => {
  return (
    <Box w="90%" px="30px">
      <Heading fontWeight={600} fontSize="35px" marginBottom="30px">
        Edit Course
      </Heading>

      <Box border="1px" borderColor="#E9ECEF" my="10px" px="15px">
        <Text color="#8385A4">Course Teacher:</Text>
        <Input
          fontWeight={500}
          fontSize="20px"
          bg="#F5F7FA"
          borderRadius="10px"
          px="10px"
          marginBottom="10px"
          value="Placeholder"
        />
      </Box>

      <Box border="1px" borderColor="#E9ECEF" my="10px" px="15px">
        <Text color="#8385A4">Course name:</Text>
        <Input
          fontWeight={500}
          fontSize="20px"
          bg="#F5F7FA"
          borderRadius="10px"
          px="10px"
          marginBottom="10px"
          value="Placeholder"
        />
      </Box>

      <Flex border="1px" borderColor="#E9ECEF" direction="column" my="10px">
        <Flex justifyContent="space-between" w="100%" my="20px">
          <Box px="15px">
            <Text color="#8385A4">Course start:</Text>
          </Box>
          <Box px="15px">
            <Text>TODO</Text>
          </Box>
        </Flex>

        <Box h="1px" bg="#E9ECEF" mx="15px" />

        <Flex justifyContent="space-between" w="100%" my="20px">
          <Box px="15px">
            <Text color="#8385A4">Course end:</Text>
          </Box>
          <Box px="15px">
            <Text>TODO</Text>
          </Box>
        </Flex>
      </Flex>

      <Table my="10px">
        <Tbody>
          <Tr>
            <Td
              border="1px"
              borderColor="#E9ECEF"
              w="50%"
              fontWeight={500}
              color="#8385A4"
            >
              HOURS
            </Td>
            <Td border="1px" borderColor="#E9ECEF" fontWeight={500}>
              <Input bg="#F5F7FA" borderRadius="10px" value="Placeholder" />
            </Td>
          </Tr>
        </Tbody>
      </Table>

      <Flex
        justifyContent="space-between"
        w="100%"
        my="10px"
        border="1px"
        borderColor="#E9ECEF"
        px="15px"
        py="15px"
      >
        <Box px="15px">
          <Text color="#8385A4">Language</Text>
        </Box>
        <Box px="15px">
          <Text>TODO</Text>
        </Box>
      </Flex>
    </Box>
  )
}
