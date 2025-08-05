import { Box, Flex, Text } from "@chakra-ui/react"

interface Props {
  titleOnTop?: string
  title?: string
  value: string | number
  w?: string
  h?: string
  fontSize?: string
  fontWeight?: string
  borderRadius?: string
}

export const DetailField = ({
  title,
  titleOnTop,
  value,
  w = "full",
  h,
  fontSize,
  fontWeight = "semibold",
  borderRadius = "full",
}: Props) => {
  return (
    <Box overflow="hidden" w="full">
      {titleOnTop && (
        <Text my="1%" fontWeight="semibold" color="gray.700">
          {titleOnTop}
        </Text>
      )}

      <Flex
        w={w}
        gap="0.5rem"
        p="0.8rem"
        bg="gray.50"
        borderRadius={borderRadius}
        borderWidth="1px"
        borderColor="gray.200"
        overflow="hidden"
        fontSize={fontSize}
        h={h}
      >
        <Text fontWeight="semibold" color="gray.700" flexShrink="1">
          {title}
        </Text>
        <Text
          color="firma.shade"
          overflow="hidden"
          textOverflow="ellipsis"
          whiteSpace="nowrap"
          flex="1"
          fontSize={fontSize}
          fontWeight={fontWeight}
        >
          {value}
        </Text>
      </Flex>
    </Box>
  )
}
