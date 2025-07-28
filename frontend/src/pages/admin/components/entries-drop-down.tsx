import { Flex, Text, Select } from "@chakra-ui/react"
import { BsChevronDown } from "react-icons/bs"

interface Props {
  setTake: (take: number) => void
}

export const EntriesDropDown = ({ setTake }: Props) => {
  const handleChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const selected = parseInt(event.target.value)
    setTake(selected)
  }

  return (
    <Flex gap="5px" alignItems="center" h="50px">
      <Text color="firma.shade" fontWeight="400" fontSize="14px">
        Show entries
      </Text>
      <Select
        w="76px"
        h="40px"
        icon={<BsChevronDown />}
        borderRadius={0}
        onChange={handleChange}
        defaultValue="10"
      >
        <option value="10">10</option>
        <option value="25">25</option>
        <option value="50">50</option>
      </Select>
    </Flex>
  )
}
