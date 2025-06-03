import {
  Box,
  Input,
  Table,
  Tag,
  Tbody,
  Td,
  Text,
  Thead,
  Tr,
} from "@chakra-ui/react"

export const EditDescriptionBox = () => {
  return (
    <Box border="1px" borderColor="#E9ECEF" w="100%">
      <Text
        color="#8385A4"
        fontWeight={500}
        fontSize="16px"
        marginTop="25px"
        mx="25px"
      >
        COURSE DESCRIPTION:
      </Text>

      <Input
        bg="#F5F7FA"
        value="TODO"
        my="5px"
        mx="25px"
        w="95%"
        fontSize="14px"
      />

      <Text color="#8385A4" fontWeight={500} fontSize="16px" mx="25px">
        COURSE STATUS
      </Text>

      <Tag
        border="1px"
        borderColor="#DE9E21"
        borderRadius="150px"
        color="#DE9E21"
        marginLeft="25px"
        marginTop="10px"
        w="128px"
        h="37px"
        justifyContent="center"
        bg="#FFEECC"
      >
        Upcoming
      </Tag>

      <Tag
        border="1px"
        borderColor="#E9ECEF"
        borderRadius="150px"
        color="#8385A4"
        marginLeft="25px"
        marginTop="10px"
        w="128px"
        h="37px"
        justifyContent="center"
      >
        Ongoing
      </Tag>

      <Text
        color="#8385A4"
        fontWeight={500}
        fontSize="16px"
        marginTop="25px"
        mx="25px"
      >
        INTERNSHIP COURSE:
      </Text>

      <Tag
        border="1px"
        borderRadius="150px"
        borderColor="#2F953F"
        bg="#CCFFD4"
        color="#2F953F"
        marginLeft="25px"
        marginTop="10px"
        w="128px"
        h="37px"
        justifyContent="center"
      >
        Yes
      </Tag>

      <Tag
        border="1px"
        borderRadius="150px"
        borderColor="#E9ECEF"
        color="#8385A4"
        mx="25px"
        marginTop="10px"
        w="128px"
        h="37px"
        justifyContent="center"
      >
        No
      </Tag>

      <Text
        color="#8385A4"
        fontWeight={500}
        fontSize="16px"
        marginTop="25px"
        mx="25px"
      >
        PARTICIPANTS:
      </Text>

      <Table mx="25px" color="#8385A4" maxW={{ sm: "500px", "2xl": "624px" }}>
        <Thead bg="#F8F9FA">
          <Tr>
            <Td border="1px" borderColor="#E9ECEF" w="33%">
              PARTICIPANT
            </Td>
            <Td border="1px" borderColor="#E9ECEF" w="33%">
              INFO
            </Td>
            <Td border="1px" borderColor="#E9ECEF" w="33%">
              HOURS COMPLETED
            </Td>
          </Tr>
        </Thead>
        <Tbody>
          <Tr>
            <Td border="1px" borderColor="#E9ECEF">
              Placeholder
            </Td>
            <Td border="1px" borderColor="#E9ECEF">
              Placeholder
            </Td>
            <Td border="1px" borderColor="#E9ECEF">
              Placeholder
            </Td>
          </Tr>
          <Tr>
            <Td border="1px" borderColor="#E9ECEF">
              Placeholder
            </Td>
            <Td border="1px" borderColor="#E9ECEF">
              Placeholder
            </Td>
            <Td border="1px" borderColor="#E9ECEF">
              Placeholder
            </Td>
          </Tr>
          <Tr>
            <Td border="1px" borderColor="#E9ECEF">
              Placeholder
            </Td>
            <Td border="1px" borderColor="#E9ECEF">
              Placeholder
            </Td>
            <Td border="1px" borderColor="#E9ECEF">
              Placeholder
            </Td>
          </Tr>
          <Tr>
            <Td border="1px" borderColor="#E9ECEF">
              Placeholder
            </Td>
            <Td border="1px" borderColor="#E9ECEF">
              Placeholder
            </Td>
            <Td border="1px" borderColor="#E9ECEF">
              Placeholder
            </Td>
          </Tr>
        </Tbody>
      </Table>
    </Box>
  )
}
