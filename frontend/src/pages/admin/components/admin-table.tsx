import {
  Box,
  Img,
  Table,
  Text,
  Thead,
  Tbody,
  Tr,
  Th,
  Flex,
  Checkbox,
} from "@chakra-ui/react"
import { EntriesDropDown } from "./entries-drop-down.tsx"
import OrderIcon from "../../../assets/admin-order-icon.png"

interface Props {
  checkbox?: boolean
  headers: { title: string; icon?: boolean }[]
  contents: React.ReactNode
  controls?: React.ReactNode
}

{
  /* TODO: Make responsive for smaller screens */
}
export const AdminTable = ({
  headers = [],
  checkbox = false,
  contents,
  controls,
}: Props) => {
  return (
    <Flex direction="column" maxW="100%" w="90%">
      <Box border="1px solid #EBEDF0">
        {/* Table toolbar */}
        <Flex gap="35px" p="15px">
          <EntriesDropDown />
          {controls ?? <></>}
        </Flex>

        <Table
          variant="simple"
          gap="5px"
          fontWeight="500"
          fontSize="14px"
          color="#2B2E48"
          __css={{
            "table-layout": "fixed",
            w: "100%",
          }}
        >
          {/* Table headers */}
          <Thead bg="#F8F9FA" p="none">
            <Tr>
              {checkbox && (
                <Th key="checkbox" w="10px" maxH="21px">
                  <Checkbox size="md" defaultChecked disabled />
                </Th>
              )}

              {headers.map((header, index) => (
                <Th
                  key={index}
                  fontWeight="400"
                  fontSize="14px"
                  lineHeight="21px"
                  textTransform="none"
                  color="#847B8B"
                >
                  <Flex gap="2px" alignItems="center">
                    <Text>{header.title}</Text>
                    {header.icon && (
                      <Img
                        src={OrderIcon}
                        alt="Change order icon"
                        h="18px"
                        w="18px"
                      />
                    )}
                  </Flex>
                </Th>
              ))}
            </Tr>
          </Thead>

          {/* Table content */}
          <Tbody>{contents}</Tbody>
        </Table>

        {/* TODO: Paginator */}
        <Flex
          w="95%"
          h="70px"
          alignItems="center"
          justifyContent="space-between"
          m="auto"
          fontWeight="500"
          color="#667085"
        >
          <Box>
            <Text>Showing ... from ...</Text>
          </Box>
          <Box>
            <Text>Paginator</Text>
          </Box>
        </Flex>
      </Box>
    </Flex>
  )
}
