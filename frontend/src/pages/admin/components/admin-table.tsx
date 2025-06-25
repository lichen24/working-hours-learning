import { CheckIcon } from "@chakra-ui/icons"
import {
  Box,
  Checkbox,
  Flex,
  Img,
  Table,
  Tbody,
  Text,
  Th,
  Thead,
  Tr,
} from "@chakra-ui/react"
import OrderIcon from "../../../assets/admin-order-icon.png"

interface Props {
  checkbox?: boolean
  headers: { title: string; icon?: boolean }[]
  contents: React.ReactNode
  controls?: React.ReactNode
  onSort?: (title: string) => void
}

export const AdminTable = ({
  headers = [],
  checkbox,
  contents,
  controls,
  onSort,
}: Props) => {
  return (
    <Box border="1px solid #E4E7EB" w="100%">
      <Flex fontWeight="500" direction="column">
        {/* Table toolbar */}
        <Flex m="15px">{controls ?? <></>}</Flex>

        <Box maxW="1540px">
          <Table
            variant="simple"
            gap="5px"
            fontWeight="500"
            fontSize="14px"
            color="#2B2E48"
            __css={{
              tableLayout: "fixed",
              w: "100%",
            }}
          >
            {/* Table headers */}
            <Thead p="0" bg="#F8F9FA">
              <Tr>
                {checkbox && (
                  <Th w="10px" maxH="20px">
                    <Checkbox
                      size="lg"
                      variant="rounded"
                      icon={<CheckIcon boxSize="70%" color="shade.500" />}
                      pointerEvents="none"
                    />
                  </Th>
                )}

                {headers.map((header) => (
                  <Th
                    key={header.title}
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
                          cursor="pointer"
                          onClick={() => {
                            onSort && onSort(header.title)
                          }}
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
        </Box>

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
      </Flex>
    </Box>
  )
}
