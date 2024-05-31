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

interface TableRow {
  number: string
  description: string
  agree: boolean
}

interface ResponsiveTableProps {
  heading: string
  rows: TableRow[]
  checkedRows: { [key: string]: boolean }
  handleCheckboxChange: (number: string, checked: boolean) => void
  submitted: boolean
}

const ResponsiveTable: React.FC<ResponsiveTableProps> = ({
  heading,
  rows,
  checkedRows,
  handleCheckboxChange,
  submitted,
}) => {
  return (
    <Box mb={6}>
      <Heading size="md" color="firma.shade" p="20px">
        {heading}
      </Heading>
      <TableContainer
        borderRadius="md"
        border="1px"
        borderColor="gray.300"
        width="100%"
      >
        <Table variant="simple" size="md">
          <Thead>
            <Tr>
              <Th
                border="1px"
                borderColor="gray.300"
                backgroundColor="#E9ECEF"
                w="2vh"
                textAlign="center"
              >
                Number
              </Th>
              <Th
                border="1px"
                borderColor="gray.300"
                backgroundColor="#E9ECEF"
                w="100vh"
              >
                Description
              </Th>
              <Th
                border="1px"
                borderColor="gray.300"
                backgroundColor="#E9ECEF"
                textAlign="center"
              >
                Agree
              </Th>
            </Tr>
          </Thead>
          <Tbody>
            {rows.map((row, index) => (
              <Tr
                key={index}
                bg={
                  submitted && !checkedRows[row.number]
                    ? "red.50"
                    : "transparent"
                }
              >
                <Td
                  border="1px"
                  borderColor="gray.300"
                  whiteSpace="normal"
                  textAlign="center"
                  color={
                    submitted && !checkedRows[row.number]
                      ? "red.500"
                      : "inherit"
                  }
                >
                  {row.number}
                </Td>
                <Td
                  border="1px"
                  borderColor="gray.300"
                  whiteSpace="normal"
                  color={
                    submitted && !checkedRows[row.number]
                      ? "red.500"
                      : "inherit"
                  }
                  dangerouslySetInnerHTML={{ __html: row.description }}
                />
                <Td border="1px" borderColor="gray.300" textAlign="center">
                  <Checkbox
                    // colorScheme="firma.main"
                    // Doesn't show Firma color, instead showing white???
                    isChecked={checkedRows[row.number]}
                    onChange={(e) =>
                      handleCheckboxChange(row.number, e.target.checked)
                    }
                  />
                </Td>
              </Tr>
            ))}
          </Tbody>
        </Table>
      </TableContainer>
    </Box>
  )
}

export default ResponsiveTable
