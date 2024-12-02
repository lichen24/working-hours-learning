import { Box, Button, Flex, Heading } from "@chakra-ui/react"
import { AdminLayout } from "@/Layouts/admin"
import { AdminPanelContainer } from "../components/adminpanel-container"
import { SearchBar } from "../components/searchbar"
import { EntriesDropDown } from "./components/entries-drop-down"
import { DropDownMenu } from "./components/drop-down-menu"

export const Students = () => {
  return (
    <AdminPanelContainer>
      <AdminLayout>
        <Flex direction="column">
          <Flex justifyContent="space-between">
            <Heading p="7"> Students </Heading>
            <Button w="200px" h="50px" my="5">
              Create Student
            </Button>
          </Flex>

          <Flex gap="10" p={5} border="1px solid #EBEDF0" h="80vh">
            <EntriesDropDown />

            <Button w="180" h="50">
              Active Students
            </Button>
            <Button variant="white" w="180" h="50">
              Inactive Students
            </Button>
            <Button variant="white" w="180" h="50">
              Graduated Students
            </Button>

            <SearchBar />

            <DropDownMenu title="Course" option="Select" />
            <DropDownMenu title="Mark" option="All type" />
          </Flex>
        </Flex>
      </AdminLayout>
    </AdminPanelContainer>
  )
}
