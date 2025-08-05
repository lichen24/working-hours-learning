import { Flex, Text } from "@chakra-ui/react"

interface ProfileRowProps {
  title: string
  value: string | undefined
  isFirstRow?: boolean
}

export const ProfileRow = ({ title, value, isFirstRow }: ProfileRowProps) => {
  return (
    <Flex
      direction="row"
      gap="4%"
      bg="gray.50"
      border="#E9ECEF 1px solid"
      borderTop={isFirstRow ? "1px solid #E9ECEF" : "none"}
      minH="50px"
      h="100%"
      fontSize="xl"
    >
      <Flex
        p="1%"
        borderRight="1px solid #E9ECEF"
        justifyContent="center"
        alignItems="center"
        textAlign="center"
        maxW="200px"
        w="100%"
      >
        <Text color="firma.shade" maxW="90%">
          {title}
        </Text>
      </Flex>
      <Flex alignItems="center" wordBreak="break-word" p="1%">
        <Text>{value}</Text>
      </Flex>
    </Flex>
  )
}

export const ProjectRow = ({ title, value, isFirstRow }: ProfileRowProps) => {
  return (
    <Flex
      direction="row"
      gap="5%"
      bg={isFirstRow ? "gray.50" : "white"}
      border="#E9ECEF 1px solid"
      borderTop={isFirstRow ? "1px solid #E9ECEF" : "none"}
      color={isFirstRow ? "firma.shade" : "black"}
      fontSize="xl"
      textAlign="center"
    >
      <Flex p="2%" borderRight="1px solid #E9ECEF" maxW="400px" w="100%">
        <Text ml="5%">{title}</Text>
      </Flex>
      <Flex
        h="100%"
        alignItems="center"
        wordBreak="break-word"
        p="2%"
        maxW="40%"
        w="100%"
        textAlign="left"
      >
        <Text>{value}</Text>
      </Flex>
    </Flex>
  )
}
