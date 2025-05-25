import { Route } from "@/routes/admin/courses/$courseId"
import { Box, Table, Tag, Td, Text, Tr } from "@chakra-ui/react"

export const DescriptionBox = () => {
  const course = Route.useLoaderData()

  return (
    <Box border="1px" borderColor="#E9ECEF" maxW="891px">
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

      <Tag border="1px" borderRadius="150px" mx="25px" marginTop="10px">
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

      <Text
        color="#8385A4"
        fontWeight={500}
        fontSize="16px"
        marginTop="25px"
        mx="25px"
      >
        REQUIRED HOURS:
      </Text>

      <Table mx="25px" w="402px">
        <Tr bg="#F8F9FA">
          <Td border="1px" borderColor="#E9ECEF" w="50%">
            HOURS
          </Td>
          <Td border="1px" borderColor="#E9ECEF">
            {course.requiredHours}
          </Td>
        </Tr>
      </Table>
    </Box>
  )
}
