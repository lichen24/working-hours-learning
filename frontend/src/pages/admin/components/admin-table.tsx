import { DynamicPaginator } from "@/components/dynamic-paginator"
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
  useMediaQuery,
} from "@chakra-ui/react"
import React from "react"
import OrderIcon from "../../../assets/admin-order-icon.png"

interface PaginatorProps {
  offset: number
  take: number
  count: number
  setOffset: (offset: number) => void
}

interface Props {
  checkbox?: boolean
  headers: { title: string; icon?: boolean }[]
  contents: React.ReactNode
  controls?: React.ReactNode
  onSort?: (title: string) => void
  pagination: PaginatorProps
}

export const AdminTable = ({
  headers = [],
  checkbox,
  contents,
  controls,
  onSort,
  pagination,
}: Props) => {
  const [isBigScreen] = useMediaQuery("(min-width: 1920px)")
  return (
    <Box border="1px solid #E4E7EB" w="100%">
      <Flex fontWeight="500" direction="column">
        {/* Table toolbar */}
        <Flex py="1%" px="2%">
          {controls ?? <></>}
        </Flex>

        <Box overflowX="auto" w="100%">
          <Table
            variant="simple"
            fontWeight="medium"
            fontSize="sm"
            color="firma.text"
            layout={isBigScreen ? "auto" : "fixed"}
            w="full"
            minW="1100px"
            size={isBigScreen ? "md" : "sm"}
          >
            {/* Table headers */}
            <Thead p="0" bg="#F8F9FA">
              <Tr>
                {checkbox && (
                  <Th w="10px">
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
                    fontWeight="normal"
                    fontSize="sm"
                    textTransform="none"
                    color="firma.shade"
                    height="4rem"
                  >
                    <Flex gap="2%" alignItems="center">
                      <Text>{header.title}</Text>
                      {header.icon && (
                        <Img
                          src={OrderIcon}
                          alt="Change order icon"
                          h="18px"
                          w="18px"
                          cursor="pointer"
                          onClick={() => {
                            if (onSort) {
                              onSort(header.title)
                            }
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
        <DynamicPaginator
          offset={pagination.offset}
          take={pagination.take}
          count={pagination.count}
          setOffset={pagination.setOffset}
        />
      </Flex>
    </Box>
  )
}
