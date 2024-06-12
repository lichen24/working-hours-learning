import React, { useRef, useState } from "react"
import { Input, Button, IconButton, Flex, Text } from "@chakra-ui/react"
import { SearchIcon, RepeatIcon } from "@chakra-ui/icons"
import { IconBox } from "../../../components/IconBox"

interface SearchBarProps {
  setSortingValues: (value: string[]) => void
  setNameSearchValue: (value: string) => void
}

export const SearchBar: React.FC<SearchBarProps> = ({
  // Do not make since atm to make this global component
  // because the buttons may very, and the logic is simple.
  // TODO: Maybe create a input theme variant called search?

  setSortingValues,
  setNameSearchValue,
}) => {
  // TODO: Test and think if submit and reset button is not needed
  const inputRef = useRef<HTMLInputElement>(null)
  const [debounceTimeout, setDebounceTimeout] = useState<number | null>(null);
  // 'Search' button clicked
  const handleSubmit = (event: React.FormEvent<HTMLDivElement>) => {
    event.preventDefault()
    if (inputRef.current) {
      const inputValue = inputRef.current.value
      setNameSearchValue(inputValue)
      inputRef.current.blur() // Make input unfocussed on submit
    }
  }
  //Updating the result after each letter input
  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;

    if (debounceTimeout) {
      clearTimeout(debounceTimeout);
    }

    const newTimeout = window.setTimeout(() => {
      setNameSearchValue(value);
    }, 100);

    setDebounceTimeout(newTimeout);
  };

  // The clear all button - left side of 'Search' button
  const clearAllValues = () => {
    setNameSearchValue("")
    setSortingValues([])
    if (inputRef.current) {
      inputRef.current.value = ""
    }
  }

  return (
    <Flex
      as="form"
      alignItems={"baseline"}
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
          onChange={handleInputChange}
        />
      </Flex>

      <IconButton
        variant={"white"}
        aria-label={"Remove search terms"}
        icon={<RepeatIcon />}
        onClick={() => clearAllValues()}
      />
      <Button type="submit">Search</Button>
    </Flex>
  )
}
