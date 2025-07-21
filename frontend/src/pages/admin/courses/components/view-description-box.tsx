import { Route } from "@/routes/admin/courses/$courseId"
import { Box, Table, Tag, Tbody, Td, Text, Thead, Tr } from "@chakra-ui/react"

export const DescriptionBox = () => {
  const course = Route.useLoaderData()

  return (
    <Box border="1px" borderColor="#E9ECEF" w="100%">
      <Text color="#8385A4" fontWeight={500} fontSize="16px" m="25px">
        COURSE DESCRIPTION
      </Text>

      <Text m="25px">TODO</Text>

      <Text
        color="#8385A4"
        fontWeight={500}
        fontSize="16px"
        marginTop="25px"
        mx="25px"
      >
        COURSE STATUS
      </Text>

      <Tag
        border="1px"
        borderRadius="150px"
        mx="25px"
        marginTop="10px"
        w="128px"
        h="37px"
        justifyContent="center"
      >
        TODO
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

      <Text
        color="#8385A4"
        fontWeight={500}
        fontSize="16px"
        marginTop="25px"
        mx="25px"
      >
        REQUIRED HOURS:
      </Text>

      <Table mx="25px" w="402px" marginBottom="40px">
        <Tbody>
          <Tr bg="#F8F9FA">
            <Td border="1px" borderColor="#E9ECEF" w="50%" fontWeight={500}>
              HOURS
            </Td>
            <Td border="1px" borderColor="#E9ECEF" fontWeight={500}>
              {course.course.requiredHours}
            </Td>
          </Tr>
        </Tbody>
      </Table>
    </Box>
  )
}
