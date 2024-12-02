import { Flex, Text, Select } from "@chakra-ui/react"
import { BsChevronDown } from "react-icons/bs"

export const EntriesDropDown = () => {
  return (
    <Flex gap="10px" alignItems="center" h="60px">
      <Text color="firma.shade" fontWeight="400" fontSize="14px">
        Show entries
      </Text>
      <Select w="76px" h="40px" icon={<BsChevronDown />} borderRadius={0}>
        <option value="10">10</option>
        <option value="25">25</option>
        <option value="50">50</option>
      </Select>
    </Flex>
  )
}
