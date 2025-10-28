import { Box, Button, Flex, Text } from "@chakra-ui/react"
import { Link, type LinkProps, useSearch } from "@tanstack/react-router"
import { useEffect } from "react"

interface PaginatorProps {
  take: number | undefined
  count: number | undefined
  page: number | undefined
  pageParam?: string
}

type PaginationButtonProps = {
  symbol: string
  selected: boolean
} & LinkProps

const PaginationButton = ({
  symbol,
  selected,
  disabled = false,
  ...props
}: PaginationButtonProps) => {
  return (
    <Link disabled={disabled} {...props}>
      <Button
        w="32px"
        h="38px"
        minH="32px"
        p="6px"
        border="none"
        bg={selected ? "#5C59E8" : "#DEDEFA"}
        color={selected ? "#FFFFFF" : "#5C59E8"}
        borderRadius="8px"
        fontSize={symbol === "<" || symbol === ">" ? "22px" : "18px"}
        fontWeight="semibold"
        _hover={{ bg: "#5C59E8", color: "#FFFFFF" }}
        as="span"
        pointerEvents={disabled ? "none" : "auto"}
        opacity={disabled ? 0.5 : 1}
      >
        {symbol}
      </Button>
    </Link>
  )
}

export const DynamicPaginator = ({
  take,
  count,
  page,
  pageParam = "page",
}: PaginatorProps) => {
  const search = useSearch({ strict: false })

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }, [page])

  if (take === undefined || count === undefined || page === undefined) {
    return null
  }

  const currentPage = page
  const pageLimit = Math.max(Math.ceil(count / take), 1)
  const offset = (page - 1) * take
  const showAmount = 5

  // determine the start and end numbers to show on the pagination
  let startPage = Math.max(currentPage - Math.floor(showAmount / 2), 1)
  let endPage = startPage + showAmount - 1

  // makes sure that at end of the pagination, the numbers don't go out of index (visually)
  if (endPage > pageLimit) {
    endPage = pageLimit
    startPage = Math.max(endPage - showAmount + 1, 1)
  }

  const previousPage = () => {
    if (currentPage <= 1) return 1
    return currentPage - 1
  }

  const nextPage = () => {
    if (currentPage >= pageLimit) return pageLimit
    return currentPage + 1
  }

  return (
    <Flex
      w="95%"
      h="62px"
      paddingTop="14px"
      paddingBottom="16px"
      alignItems="center"
      justifyContent="space-between"
      m="auto"
      fontWeight="500"
      color="#667085"
    >
      <Box>
        <Text>
          Showing {offset + 1}-{Math.min(offset + take, count)} from {count}
        </Text>
      </Box>
      <Box>
        <Flex gap={1}>
          <PaginationButton
            search={{ ...search, [pageParam]: previousPage() }}
            symbol="<"
            selected={false}
            disabled={currentPage === 1}
          />

          {[...Array(endPage - startPage + 1)].map((_, index) => {
            const pageIndex = startPage + index
            return (
              <PaginationButton
                key={pageIndex}
                search={{ ...search, [pageParam]: pageIndex }}
                symbol={pageIndex.toString()}
                selected={pageIndex === Math.max(currentPage, 1)}
              />
            )
          })}

          <PaginationButton
            search={{ ...search, [pageParam]: nextPage() }}
            symbol=">"
            selected={false}
            disabled={currentPage === pageLimit}
          />
        </Flex>
      </Box>
    </Flex>
  )
}
