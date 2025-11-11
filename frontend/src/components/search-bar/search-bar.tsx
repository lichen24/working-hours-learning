import { RepeatIcon, SearchIcon } from "@chakra-ui/icons"
import { Button, Flex, IconButton, Input, Text } from "@chakra-ui/react"
import { useRef } from "react"
import { IconBox } from "../icon-box"

interface Props {
  setSortingValues?: (value: string[]) => void
  nameSearchValue?: string
  setNameSearchValue: (value: string) => void
}

export const SearchBar = ({
  setSortingValues,
  nameSearchValue = "",
  setNameSearchValue,
}: Props) => {
  // Do not make since atm to make this global component
  // because the buttons may vary, and the logic is simple.
  // TODO: Maybe create a input theme variant called search?

  // TODO: Test and see if submit and reset buttons are not needed
  const inputRef = useRef<HTMLInputElement>(null)

  // 'Search' button clicked
  const handleSubmit = (event: React.FormEvent<HTMLDivElement>) => {
    event.preventDefault()

    if (inputRef.current) {
      const inputValue = inputRef.current.value
      setNameSearchValue(inputValue)
      inputRef.current.blur() // Make input unfocussed on submit
    }
  }

  // The clear all button - left side of 'Search' button
  const clearAllValues = () => {
    setNameSearchValue("")
    setSortingValues?.([])
    if (inputRef.current) {
      inputRef.current.value = ""
    }
  }

  return (
    <Flex
      as="form"
      alignItems={"center"}
      pl={"19px"}
      pr={"19px"}
      onSubmit={handleSubmit}
    >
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
          value={nameSearchValue}
          onChange={(event) => setNameSearchValue(event.target.value)}
        />
      </Flex>

      <IconButton
        variant={"white"}
        aria-label={"Remove search terms"}
        icon={<RepeatIcon />}
        onClick={clearAllValues}
      />

      <Button type="submit">Search</Button>
    </Flex>
  )
}
