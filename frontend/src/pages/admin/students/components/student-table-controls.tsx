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
    <Flex gap="8">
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
      {/* TODO: Add the course dropdown options */}
      <DropDownMenu title="Course" items={["Course 1", "Course 2"]} />
      <DropDownMenu title="Mark as" items={["Graduate", "Inactive"]} />
    </Flex>
  )
}
