import React from "react"
import {
  Table,
  TableContainer,
  Thead,
  Tbody,
  Tr,
  Th,
  Td,
  Checkbox,
  Box,
  Heading,
} from "@chakra-ui/react"
import PageContainer from "../../../components/PageContainer"

interface TableRow {
  number: string
  description: string
  agree: boolean
}

interface ResponsiveTableProps {
  heading: string
  rows: TableRow[]
}

const ResponsiveTable: React.FC<ResponsiveTableProps> = ({ heading, rows }) => {
  return (
    <PageContainer>
      <Box>
        <Heading size="md" color="firma.shade" p="20px">
          {heading}
        </Heading>
        <TableContainer
          borderRadius="md"
          border="1px"
          borderColor="gray.300"
          mb={0}
        >
          <Table colorScheme="gray">
            <Thead>
              <Tr>
                <Th
                  border="1px"
                  borderColor="gray.300"
                  backgroundColor="#E9ECEF"
                >
                  Number
                </Th>
                <Th
                  border="1px"
                  borderColor="gray.300"
                  backgroundColor="#E9ECEF"
                >
                  Description
                </Th>
                <Th
                  border="1px"
                  borderColor="gray.300"
                  backgroundColor="#E9ECEF"
                >
                  Agree
                </Th>
              </Tr>
            </Thead>
            <Tbody>
              {rows.map((row, index) => (
                <Tr key={index}>
                  <Td border="1px" borderColor="gray.300" whiteSpace="normal">
                    {row.number}
                  </Td>
                  <Td
                    border="1px"
                    borderColor="gray.300"
                    whiteSpace="normal"
                    dangerouslySetInnerHTML={{ __html: row.description }}
                  />

                  <Td border="1px" borderColor="gray.300">
                    <Checkbox defaultChecked={row.agree} />
                  </Td>
                </Tr>
              ))}
            </Tbody>
          </Table>
        </TableContainer>
      </Box>
    </PageContainer>
  )
}

export default ResponsiveTable
