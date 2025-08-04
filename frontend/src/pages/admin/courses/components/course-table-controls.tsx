import React, { useState } from "react"
import {
  Box,
  Button,
  Flex,
  Menu,
  MenuButton,
  MenuList,
  Checkbox,
  Stack,
} from "@chakra-ui/react"
import { BsChevronDown } from "react-icons/bs"
import { EntriesDropDown } from "../../components/entries-drop-down"
import { SearchBar } from "../../components/searchbar"
import { PaginationFilter } from "@/types/pagination/response.ts"
import { CourseStatus } from "@/types/course/enums.ts"

interface Props {
  setTake: (take: number) => void
  setFilter: React.Dispatch<React.SetStateAction<PaginationFilter>>
}

export const TableControls = ({ setTake, setFilter }: Props) => {
  const [selectedStatuses, setSelectedStatuses] = useState<CourseStatus[]>([])

  const handleSearch = (query: string) => {
    setFilter((prev) => {
      const updated = { ...prev }
      if (query === "") {
        delete updated.name
      } else {
        updated.name = query
      }
      return updated
    })
  }

  const handleStatusToggle = (status: CourseStatus) => {
    const newStatuses = selectedStatuses.includes(status)
      ? selectedStatuses.filter((prevStatus) => prevStatus !== status)
      : [...selectedStatuses, status]
    setSelectedStatuses(newStatuses)
    setFilter((prev) => {
      return { ...prev, status: newStatuses }
    })
  }

  return (
    <Flex justifyContent="space-between" w="100%" alignItems="center">
      <EntriesDropDown setTake={setTake} />
      <Flex gap="8" alignItems="center">
        <SearchBar handleSearch={handleSearch} />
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
            w="250px"
          >
            <Box
              as="span"
              maxW="calc(100% - 10px)"
              overflow="hidden"
              whiteSpace="nowrap"
              textOverflow="ellipsis"
              display="block"
            >
              {selectedStatuses.length > 0
                ? `Course Status: ${selectedStatuses.join(", ")}`
                : "Course Status: Select"}
            </Box>
          </MenuButton>
          <MenuList paddingX="20px">
            <Stack direction="column">
              <Checkbox
                isChecked={selectedStatuses.includes(CourseStatus.ONGOING)}
                onChange={() => handleStatusToggle(CourseStatus.ONGOING)}
              >
                Ongoing
              </Checkbox>
              <Box h="1px" bgColor="#EBEDF0" />
              <Checkbox
                isChecked={selectedStatuses.includes(CourseStatus.COMPLETED)}
                onChange={() => handleStatusToggle(CourseStatus.COMPLETED)}
              >
                Completed
              </Checkbox>
            </Stack>
          </MenuList>
        </Menu>
      </Flex>
    </Flex>
  )
}
