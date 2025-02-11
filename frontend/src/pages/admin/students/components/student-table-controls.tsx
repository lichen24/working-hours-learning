import { Box, Flex, Button } from "@chakra-ui/react"
import { DropDownMenu } from "./drop-down-menu.tsx"
import { SearchBar } from "../../components/searchbar"
import { EntriesDropDown } from "../../components/entries-drop-down"

interface Props {
  studentStatus: string
  setStudentStatus: (status: string) => void
}

export const TableControls = ({ studentStatus, setStudentStatus }: Props) => {
  const studentStatusOption = [
    "Active Students",
    "Inactive Students",
    "Graduated Students",
  ]

  return (
    <Flex gap="4" wrap="wrap">
      <EntriesDropDown />
      {studentStatusOption.map((status, index) => (
        <Box key={index} mb="4">
          <Button
            isActive={studentStatus === status}
            onClick={() => setStudentStatus(status)}
            variant={studentStatus === status ? "blue" : "white"}
            w="180px"
            h="50px"
            m="none"
          >
            {status}
          </Button>
        </Box>
      ))}
      <SearchBar />
      <DropDownMenu title="Course" option="Select" />
      <DropDownMenu title="Mark" option="All type" />
    </Flex>
  )
}
