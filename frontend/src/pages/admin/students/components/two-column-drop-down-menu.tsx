import { CheckIcon } from "@chakra-ui/icons"
import {
  Box,
  Button,
  Checkbox,
  Flex,
  GridItem,
  Menu,
  MenuButton,
  MenuItem,
  MenuList,
  SimpleGrid,
  Text,
} from "@chakra-ui/react"
import { useState } from "react"
import { BsChevronDown } from "react-icons/bs"

interface Props {
  title: string
  column1: string[]
  column2: string[]
}

export const TwoColumnDropdownMenu = ({ title, column1, column2 }: Props) => {
  const [selectedYear, setSelectedYear] = useState<string | null>()
  const [selectedCourse, setSelectedCourse] = useState<string | null>()

  const handleYearSelect = (item: string) => {
    item === selectedYear ? setSelectedYear(null) : setSelectedYear(item)
  }
  const handleCourseSelect = (item: string) => {
    item === selectedCourse ? setSelectedCourse(null) : setSelectedCourse(item)
  }

  return (
    <Box>
      <Menu closeOnSelect={false}>
        <MenuButton
          as={Button}
          variant="white"
          borderColor="shade.200"
          color="firma.text"
          h="50px"
          w="200px"
          textAlign="left"
          _hover={{ boxShadow: "none" }}
          m="none"
        >
          <Flex
            fontSize="sm"
            fontWeight="normal"
            justifyContent="space-between"
            alignItems="center"
          >
            <Flex gap="2" overflow="hidden">
              <Text color="firma.shade">{title} :</Text>
              <Text color="firma.text" isTruncated whiteSpace="nowrap">
                {selectedCourse && selectedYear
                  ? `${selectedCourse} ${selectedYear}`
                  : (selectedCourse ?? selectedYear ?? "Select")}
              </Text>
            </Flex>
            <Box w="1/10">
              <BsChevronDown />
            </Box>
          </Flex>
        </MenuButton>

        <MenuList
          border="1px solid #E9ECEF"
          overflowY="auto"
          maxH="200px"
          p="0"
          w="85%"
        >
          <SimpleGrid columns={3}>
            <GridItem colSpan={2}>
              {column1.map((item) => (
                <MenuItem
                  key={item}
                  onClick={() => handleCourseSelect(item)}
                  borderBottom="1px solid #E9ECEF"
                  borderRight="1px solid #E9ECEF"
                  p="7%"
                  h="full"
                  maxH="40px"
                  gap="2"
                >
                  <Checkbox
                    variant="rounded"
                    size="lg"
                    icon={<CheckIcon boxSize="70%" />}
                    iconColor={item === selectedCourse ? "white" : "shade.500"}
                    isChecked={item === selectedCourse}
                    pointerEvents="none"
                  />
                  <Text
                    fontSize="xs"
                    noOfLines={2}
                    isTruncated
                    whiteSpace="normal"
                    fontWeight="medium"
                    color={
                      item == selectedCourse ? "firma.main" : "firma.shade"
                    }
                  >
                    {item}
                  </Text>
                </MenuItem>
              ))}
            </GridItem>

            <GridItem colSpan={1}>
              {column2.map((item) => (
                <MenuItem
                  key={item}
                  onClick={() => handleYearSelect(item)}
                  borderBottom="1px solid #E9ECEF"
                  borderLeft="1px solid #E9ECEF"
                  p="7%"
                  h="full"
                  maxH="40px"
                  gap="2"
                >
                  <Checkbox
                    variant="rounded"
                    size="lg"
                    icon={<CheckIcon boxSize="70%" />}
                    iconColor={item === selectedYear ? "white" : "shade.500"}
                    isChecked={item === selectedYear}
                    pointerEvents="none"
                  />
                  <Text
                    fontSize="xs"
                    fontWeight="medium"
                    color={item == selectedYear ? "firma.main" : "firma.shade"}
                  >
                    {item}
                  </Text>
                </MenuItem>
              ))}
            </GridItem>
          </SimpleGrid>
        </MenuList>
      </Menu>
    </Box>
  )
}
