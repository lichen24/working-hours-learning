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
  useMediaQuery,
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
  checkbox = false,
  contents,
  controls,
  onSort,
}: Props) => {
  // If the screen width is smaller than 1880px, the table gets horizontal scroll
  // (1880 = width of the table + width of the sidebar)
  const [isBigScreen] = useMediaQuery("(min-width: 1880px)")

  return (
    <Box
      border="1px solid #E4E7EB"
      overflowX={isBigScreen ? "hidden" : "auto"}
      w={isBigScreen ? "1540px" : "50vw"}
    >
      <Flex fontWeight="500" direction="column">
        {/* Table toolbar */}
        <Flex m="15px">{controls ?? <></>}</Flex>

        <Box w="1540px">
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
            <Thead bg="#F8F9FA" p="none">
              <Tr>
                {checkbox && (
                  <Th key="checkbox" w="10px" maxH="21px">
                    <Checkbox size="md" defaultChecked disabled />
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
