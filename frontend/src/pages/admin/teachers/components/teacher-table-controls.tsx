import { Box, Flex } from "@chakra-ui/react"
import { EntriesDropDown } from "../../components/entries-drop-down"
import { SearchBar } from "../../components/searchbar"

export const TeacherTableControls = () => {
  return (
    <Flex alignItems="center" py="10px" w="100%" justifyContent="space-between">
      <Box>
        <EntriesDropDown />
      </Box>
      <Box>
        <SearchBar />
      </Box>
    </Flex>
  )
}
