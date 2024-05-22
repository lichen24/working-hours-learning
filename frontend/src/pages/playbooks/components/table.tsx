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

const ResponsiveTable: React.FC<ResponsiveTableProps> = ({ rows }) => {
  return (
    <PageContainer>
      <Box mb={4}>
        <TableContainer
          overflowX="auto"
          borderRadius="md"
          border="1px"
          borderColor="gray.300"
        >
          <Table variant="striped" colorScheme="gray">
            <Thead>
              <Tr>
                <Th>Number</Th>
                <Th>Description</Th>
                <Th>Agree</Th>
              </Tr>
            </Thead>
            <Tbody>
              {rows.map((row, index) => (
                <Tr key={index}>
                  <Td whiteSpace="normal">{row.number}</Td>
                  <Td
                    whiteSpace="normal"
                    dangerouslySetInnerHTML={{ __html: row.description }}
                  />

                  <Td>
                    <Checkbox
                      defaultChecked={row.agree}
                      colorScheme="#6473FF"
                    />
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
