import { Flex } from "@chakra-ui/react"
import { faCircleNotch } from "@fortawesome/free-solid-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"

export const Loading = () => {
  return (
    <Flex alignItems={"center"} justifyContent={"center"} height={"100vh"}>
      <FontAwesomeIcon icon={faCircleNotch} size="2xl" spin />
    </Flex>
  )
}
