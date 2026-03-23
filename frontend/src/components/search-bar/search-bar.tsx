import {
  displaySearchValue,
  normalizeSearchValue,
} from "@/utils/search-value-utils"
import { RepeatIcon, SearchIcon } from "@chakra-ui/icons"
import { Flex, IconButton, Input, Text } from "@chakra-ui/react"
import { useRef } from "react"
import { IconBox } from "../icon-box"

interface Props {
  setSortingValues?: (value: string[]) => void
  nameSearchValue?: string
  setNameSearchValue: (value: string) => void
}

export const SearchBar = ({
  nameSearchValue = "",
  setNameSearchValue,
}: Props) => {
  // Do not make since atm to make this global component
  // because the buttons may vary, and the logic is simple.
  // TODO: Maybe create a input theme variant called search?

  // TODO: Test and see if submit and reset buttons are not needed
  const inputRef = useRef<HTMLInputElement>(null)

  const formattedSearchValue = displaySearchValue(nameSearchValue)

  const clearAllValues = () => setNameSearchValue("")

  return (
    <Flex as="form" alignItems={"center"} pl={"19px"} pr={"19px"}>
      <IconBox icon={<SearchIcon />} />

      <Flex
        direction={"column"}
        textAlign={"left"}
        position={"relative"}
        w={"100%"}
        pl={"8px"}
        pr={"8px"}
      >
        <Text
          color={"firma.shade"}
          fontSize={"14px"}
          lineHeight={"24px"}
          fontWeight={"500"}
          position={"absolute"}
          top={"-17px"}
        >
          Find By Name
        </Text>

        <Input
          ref={inputRef}
          type="text"
          variant={"flushed"}
          border={"none"}
          color={"#2B2E48"}
          fontSize={"18px"}
          fontWeight={"500"}
          placeholder={"Search..."}
          _placeholder={{ color: "#2B2E48" }}
          value={formattedSearchValue}
          onChange={(event) =>
            setNameSearchValue(normalizeSearchValue(event.target.value))
          }
        />
      </Flex>

      <IconButton
        variant={"white"}
        aria-label={"Remove search terms"}
        icon={<RepeatIcon />}
        onClick={clearAllValues}
      />
    </Flex>
  )
}
