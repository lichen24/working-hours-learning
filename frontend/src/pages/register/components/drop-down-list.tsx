import { CompetenceTrack } from "@/types/competence-track/response"
import {
  Box,
  Button,
  Flex,
  FormControl,
  Image,
  Menu,
  MenuButton,
  MenuItem,
  MenuList,
  Text,
} from "@chakra-ui/react"
import { useState } from "react"
import { BsChevronDown } from "react-icons/bs"

interface Props {
  icon: string
  heading: string
  isRequired?: boolean
  dropDownOptions: CompetenceTrack[] | string[]
  onChange: (value: string) => void
  width: string
  studentTrackValue?: string
}

export const DropdownList = ({
  icon,
  heading,
  dropDownOptions,
  isRequired,
  onChange,
  width,
  studentTrackValue,
}: Props) => {
  const [value, setValue] = useState(
    studentTrackValue ? studentTrackValue : "Select..."
  )

  const currentYear = new Date().getFullYear()
  const pastYears = 8
  const yearsArray = Array.from(
    { length: pastYears },
    (_, i) => currentYear - i
  )

  const isCompetenceTrack = (
    item: CompetenceTrack | string
  ): item is CompetenceTrack => {
    return (item as CompetenceTrack).fullName !== undefined
  }

  return (
    <FormControl mt="2" isRequired={isRequired}>
      <Flex mt="1">
        <Menu>
          <Flex alignItems="space-between">
            <Box
              mr="2"
              minHeight="62px"
              minWidth="62px"
              bg="gray.50"
              border="1px solid #E9ECEF"
              borderRadius="full"
              display="flex"
            >
              <Image src={icon} height="24px" m="auto" />
            </Box>

            <MenuButton
              as={Button}
              variant="white"
              border="none"
              color="firma.text"
              h="56px"
              w={width}
              textAlign="left"
              _hover={{ boxShadow: "none" }}
            >
              <Text color="firma.shade" mb="1">
                {heading}{" "}
                {isRequired && (
                  <Text as="span" color="red.500">
                    *
                  </Text>
                )}
              </Text>
              <Flex
                width="100%"
                alignItems="center"
                justifyContent="space-between"
                overflow="hidden"
              >
                <Box overflow="hidden" whiteSpace="nowrap">
                  <Text fontSize="20px" maxW={width} isTruncated>
                    {studentTrackValue ? studentTrackValue : value}
                  </Text>
                </Box>
                <BsChevronDown />
              </Flex>
            </MenuButton>

            <MenuList w={width}>
              {heading === "Year of Starting Studies"
                ? yearsArray.map((year) => (
                    <MenuItem
                      key={year}
                      onClick={() => {
                        setValue(String(year))
                        onChange(String(year))
                      }}
                    >
                      {year}
                    </MenuItem>
                  ))
                : dropDownOptions.map((item, index) => {
                    return (
                      <MenuItem
                        key={index}
                        onClick={() => {
                          const selectedValue = isCompetenceTrack(item)
                            ? item.id
                            : item
                          const displayValue = isCompetenceTrack(item)
                            ? item.fullName
                            : item
                          setValue(displayValue)
                          onChange(selectedValue)
                        }}
                      >
                        {isCompetenceTrack(item)
                          ? `${item.fullName} (${item.shortName})`
                          : item}
                      </MenuItem>
                    )
                  })}
            </MenuList>
          </Flex>
        </Menu>
      </Flex>
    </FormControl>
  )
}
