import { Box, Flex, Text } from "@chakra-ui/react"

interface Props {
  color: string
}

export const ColorPalette = ({ color }: Props) => {
  return (
    <Flex direction={"column"} p={5}>
      <Text>{color}</Text>
      <Box h="100px" w="100px" bg={color} />
    </Flex>
  )
}
