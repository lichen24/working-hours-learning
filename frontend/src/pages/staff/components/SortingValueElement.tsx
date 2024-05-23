import { Flex, Button } from "@chakra-ui/react"
import { SmallCloseIcon, DeleteIcon } from "@chakra-ui/icons"

export interface SortingValueProps {
  sortingValues: string[]
  setSortingValues: (values: string[]) => void
}

export const SortingValueElement: React.FC<SortingValueProps> = ({
  // This is will create empty Flex for potential sorting values
  // That way all other content does not move when sorting values are added.
  // And list chosen sorting values and add a 'Remove All' button
  // if there are > 0 sorting values

  sortingValues,
  setSortingValues,
}) => {
  const removeValue = (value: string) => {
    setSortingValues(sortingValues.filter((item) => item !== value))
  }

  const removeAll = () => {
    setSortingValues([])
  }

  return (
    <Flex minH={"50px"} w={"100%"} wrap={"wrap"}>
      {sortingValues.length !== 0 && (
        <Button
          variant={"gentleWhite"}
          rightIcon={<DeleteIcon />}
          onClick={() => removeAll()}
        >
          Remove All
        </Button>
      )}

      {sortingValues.map((value) => (
        <Button
          key={value}
          variant={"gentleWhite"}
          rightIcon={<SmallCloseIcon />}
          onClick={() => removeValue(value)}
        >
          {value}
        </Button>
      ))}
    </Flex>
  )
}
