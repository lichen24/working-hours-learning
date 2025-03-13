import { Flex, Button } from "@chakra-ui/react";
import { SearchBar } from "../../components/searchbar"
import { EntriesDropDown } from "../../components/entries-drop-down"


interface Props {
  dataType: string;
  setDataType: (type: string) => void;
}

export const AdminTableControls = ({ dataType, setDataType }: Props) => {
  const options = [
    "User Management", 
    "Roles", 
    "Skills",
  ]

  return (
    <Flex gap="8">
      <EntriesDropDown />
      {options.map((option) => (
        <Button
          key={option}
          isActive={dataType === option}
          onClick={() => setDataType(option)}
          variant={dataType === option ? "blue" : "white"}
          w="180px"
          h="50px"
          m="none"
        >
          {option}
        </Button>
      ))}
      <SearchBar />
    </Flex>
  );
};
