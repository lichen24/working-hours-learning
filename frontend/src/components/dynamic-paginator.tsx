import React, { useMemo } from "react"
import { Box, Flex, Text, Button } from "@chakra-ui/react"

interface PaginatorProps {
  offset: number | undefined
  take: number | undefined
  count: number | undefined
  setOffset: (offset: number) => void
}

const PaginationButton = ({
  onClick,
  symbol,
  selected,
  disabled = false,
}: {
  onClick: () => void
  symbol: string
  selected: boolean
  disabled?: boolean
}) => {
  return (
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
      onClick={onClick}
      disabled={disabled}
    >
      {symbol}
    </Button>
  )
}

export const DynamicPaginator: React.FC<PaginatorProps> = ({
  offset,
  take,
  count,
  setOffset,
}) => {
  if (
    take === undefined ||
    count === undefined ||
    offset === undefined ||
    take < 0 ||
    count < 0 ||
    offset < 0
  ) {
    console.error("Invalid paginator props:", { offset, take, count })
    return null
  }

  const totalPages = Math.max(Math.ceil(count / take), 1)
  const currentPage = Math.floor(offset / take) + 1

  const handlePageChange = (toPage: number) => {
    const newOffset = (toPage - 1) * take
    setOffset(newOffset)
  }

  const buildButtons = () => {
    const buttons = []
    const showAmount = 6 // total number of buttons including both "..." buttons
    let endPage = Math.min(currentPage + Math.ceil(showAmount / 2), totalPages)
    let startPage = endPage - showAmount + 1
    if (startPage < 1) {
      startPage = 1
      endPage = Math.min(startPage + showAmount - 1, totalPages)
    }

    // Remove buttons from the ends to make room for the "..." buttons if necessary
    if (startPage !== 1) startPage += 1
    if (endPage !== totalPages) endPage -= 1

    // Previous button
    buttons.push(
      <PaginationButton
        key="prev"
        onClick={() => handlePageChange(currentPage - 1)}
        symbol="<"
        selected={false}
        disabled={currentPage === 1}
      />
    )

    // Left "..." button
    if (startPage > 1) {
      buttons.push(
        <PaginationButton
          key="dotsLeft"
          onClick={() => handlePageChange(1)}
          symbol="..."
          selected={false}
        />
      )
    }

    // Numbered buttons
    for (let i = startPage; i <= endPage; i++) {
      buttons.push(
        <PaginationButton
          key={`page-${i}`}
          onClick={() => handlePageChange(i)}
          symbol={i.toString()}
          selected={i === currentPage}
        />
      )
    }

    // Right "..." button
    if (endPage < totalPages) {
      buttons.push(
        <PaginationButton
          key="dotsRight"
          onClick={() => handlePageChange(totalPages)}
          symbol="..."
          selected={false}
        />
      )
    }

    // Next button
    buttons.push(
      <PaginationButton
        key="next"
        onClick={() => handlePageChange(currentPage + 1)}
        symbol=">"
        selected={false}
        disabled={currentPage === totalPages}
      />
    )

    return buttons
  }

  const buttons = useMemo(() => buildButtons(), [currentPage, totalPages])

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
        {count > 1 ? (
          <Text>
            Showing {offset + 1}-{Math.min(offset + take, count)} from {count}
          </Text>
        ) : (
          <Text>
            Showing {count} from {count}
          </Text>
        )}
      </Box>
      <Box>
        <Flex gap={1}>{buttons}</Flex>
      </Box>
    </Flex>
  )
}
