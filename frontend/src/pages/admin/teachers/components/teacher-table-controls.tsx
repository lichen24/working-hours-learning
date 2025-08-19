import { Box, Flex } from "@chakra-ui/react"
import { EntriesDropDown } from "../../components/entries-drop-down"
import { SearchBar } from "../../components/searchbar"

interface TeacherTableControlsProps {
  setTake: (take: number) => void
}

export const TeacherTableControls = ({
  setTake,
}: TeacherTableControlsProps) => {
  return (
    <Flex alignItems="center" py="10px" w="100%" justifyContent="space-between">
      <Box>
        <EntriesDropDown setTake={setTake} />
      </Box>
      <Box>
        <SearchBar />
      </Box>
    </Flex>
  )
}
