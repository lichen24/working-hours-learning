import { Table, Tbody, Tr, Td } from "@chakra-ui/react"

interface Props {
  tableTitles: string[]
  tableData: string[]
}

export const ProfileCard = ({ tableTitles, tableData }: Props) => {
  const table = tableTitles.map((title, index) => {
    return { title, data: tableData[index] }
  })

  return (
    <Table w="40%" backgroundColor="#F8F9FA" border="1px solid #E4E7EB">
      <Tbody>
        {table.map((table, index) => (
          <Tr key={index}>
            <Td border="1px solid #E4E7EB" color="#8385A4">
              {table.title}
            </Td>
            <Td border="1px solid #E4E7EB">{table.data}</Td>
          </Tr>
        ))}
      </Tbody>
    </Table>
  )
}
