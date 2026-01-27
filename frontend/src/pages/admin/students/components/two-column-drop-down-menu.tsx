import type { Course } from "@/types/course/response"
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
import { BsChevronDown } from "react-icons/bs"

interface Props {
  title: string
  column1: Course[]
  column2: string[]
  selectedCourses: string[]
  selectedYears: string[]
  onCoursesChange: (courses: string[] | undefined) => void
  onYearsChange: (years: string[] | undefined) => void
}

export const TwoColumnDropdownMenu = ({
  title,
  column1,
  column2,
  selectedCourses,
  selectedYears,
  onCoursesChange,
  onYearsChange,
}: Props) => {
  const selectedCourseNames = selectedCourses
    .map((id) => column1.find((c) => c.id === id)?.name)
    .filter(Boolean)

  const handleYearSelect = (item: string) => {
    const isSelected = selectedYears.includes(item)

    const updatedYears = isSelected
      ? selectedYears.filter((year) => year !== item)
      : [...selectedYears, item]

    // Pass undefined if array is empty to remove from URL
    onYearsChange(updatedYears.length === 0 ? undefined : updatedYears)
  }

  const handleCourseSelect = (item: Course) => {
    const isSelected = selectedCourses.includes(item.id)

    const updatedCourses = isSelected
      ? selectedCourses.filter((courseId) => courseId !== item.id)
      : [...selectedCourses, item.id]

    // Pass undefined if array is empty to remove from URL
    onCoursesChange(updatedCourses.length === 0 ? undefined : updatedCourses)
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
                {[...selectedCourseNames, ...selectedYears].join(", ") ||
                  "Select"}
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
                  key={item.name}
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
                    iconColor={
                      selectedCourses.includes(item.id) ? "white" : "shade.500"
                    }
                    isChecked={selectedCourses.includes(item.id)}
                    pointerEvents="none"
                  />
                  <Text
                    fontSize="xs"
                    noOfLines={2}
                    isTruncated
                    whiteSpace="normal"
                    fontWeight="medium"
                    color={
                      selectedCourses.includes(item.id)
                        ? "firma.main"
                        : "firma.shade"
                    }
                  >
                    {item.name}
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
                    iconColor={
                      selectedYears.includes(item) ? "white" : "shade.500"
                    }
                    isChecked={selectedYears.includes(item)}
                    pointerEvents="none"
                  />
                  <Text
                    fontSize="xs"
                    fontWeight="medium"
                    color={
                      selectedYears.includes(item)
                        ? "firma.main"
                        : "firma.shade"
                    }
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
