import {
  Box,
  Button,
  Flex,
  Menu,
  MenuButton,
  MenuList,
  Radio,
  RadioGroup,
  Stack,
} from "@chakra-ui/react"
import { BsChevronDown } from "react-icons/bs"
import { EntriesDropDown } from "../../components/entries-drop-down"
import { SearchBar } from "../../components/searchbar"

interface Props {
  setTake: (take: number) => void
}

export const TableControls = ({ setTake }: Props) => {
  return (
    <Flex justifyContent="space-between" marginX={{ "2xl": "100px" }}>
      <EntriesDropDown setTake={setTake} />
      <SearchBar />
      <Menu>
        <MenuButton
          as={Button}
          variant="white"
          border="1px solid #EBEDF0"
          color="#8385A4"
          fontWeight={400}
          fontSize="14px"
          fontFamily="poppins"
          h="50px"
          textAlign="left"
          rightIcon={<BsChevronDown />}
        >
          Internship course: Select
        </MenuButton>
        <MenuList paddingX="20px">
          <RadioGroup variant={"outline"}>
            <Stack>
              <Radio value="Yes">Yes</Radio>
              <Box h="1px" bgColor="#EBEDF0" />
              <Radio value="No">No</Radio>
            </Stack>
          </RadioGroup>
        </MenuList>
      </Menu>
      <Menu>
        <MenuButton
          as={Button}
          variant="white"
          border="1px solid #EBEDF0"
          color="#8385A4"
          fontWeight={400}
          fontSize="14px"
          fontFamily="poppins"
          flexWrap="wrap"
          h="50px"
          textAlign="left"
          rightIcon={<BsChevronDown />}
        >
          Course Status: Select
        </MenuButton>
        <MenuList paddingX="20px">
          <RadioGroup variant="outline">
            <Stack direction="column">
              <Radio value="Ongoing">Ongoing</Radio>
              <Box h="1px" bgColor="#EBEDF0" />
              <Radio value="Upcoming">Upcoming</Radio>
            </Stack>
          </RadioGroup>
        </MenuList>
      </Menu>
    </Flex>
  )
}
