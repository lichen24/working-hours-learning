import { Flex, Text, Select } from "@chakra-ui/react"
import { useNavigate, useSearch } from "@tanstack/react-router"
import { BsChevronDown } from "react-icons/bs"

export const EntriesDropDown = () => {
  const navigate = useNavigate()
  const search = useSearch({ strict: false })
  const { take = 10 } = search

  const handleChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const selected = parseInt(event.target.value)
    navigate({ to: ".", search: { ...search, page: 1, take: selected } })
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
        value={take}
      >
        <option value="10">10</option>
        <option value="25">25</option>
        <option value="50">50</option>
      </Select>
    </Flex>
  )
}
