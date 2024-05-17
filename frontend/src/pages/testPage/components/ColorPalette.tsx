import { Box, Flex, Text } from "@chakra-ui/react"

export default function ColorPalette({ color }: { color: string }) {
  return (
    <Flex direction={"column"} p={5}>
      <Text>{color}</Text>
      <Box h="100px" w="100px" bg={color} />
    </Flex>
  )
}
