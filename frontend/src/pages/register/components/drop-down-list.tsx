import {
  Box,
  Text,
  Flex,
  Button,
  Menu,
  Image,
  MenuButton,
  MenuItem,
  MenuList,
} from "@chakra-ui/react"
import { BsChevronDown } from "react-icons/bs"
import { useState } from "react"
import { CompetenceTrack } from "@/types/competence-track/response"

interface Props {
  icon: string
  heading: string
  dropDownOptions: CompetenceTrack[] | string[]
  onChange: (value: string) => void
}

export const DropdownList = ({
  icon,
  heading,
  dropDownOptions,
  onChange,
}: Props) => {
  const [value, setValue] = useState("Select...")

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
    <Flex mt="3">
      <Menu>
        <Flex alignItems="space-between">
          <Box
            mr="2"
            minHeight="62px"
            minWidth="62px"
            bg="#F8F9FA"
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
            w="256px"
            textAlign="left"
            _hover={{ boxShadow: "none" }}
          >
            <Text color="firma.shade" mb="1">
              {heading}
            </Text>
            <Flex
              width="100%"
              alignItems="center"
              justifyContent="space-between"
              overflow="hidden"
            >
              <Box overflow="hidden" whiteSpace="nowrap">
                <Text fontSize="20px" maxWidth="175px" isTruncated>
                  {value}
                </Text>
              </Box>
              <BsChevronDown />
            </Flex>
          </MenuButton>

          <MenuList>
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
  )
}
