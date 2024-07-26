import { Flex, Spinner } from "@chakra-ui/react"

export const Loading = () => {
  return (
    <Flex
      alignItems={"center"}
      justifyContent={"center"}
      h={"calc(100vh - 80px)"}
      w={"full"}
    >
      <Spinner
        size={"xl"}
        thickness="5px"
        speed={"1s"}
        color={"firma.main"}
        emptyColor={"#6473FF30"}
      />
    </Flex>
  )
}
