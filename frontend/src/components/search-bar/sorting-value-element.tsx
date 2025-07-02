import { DeleteIcon, SmallCloseIcon } from "@chakra-ui/icons"
import { Button, Flex } from "@chakra-ui/react"

export interface Props {
  sortingValues: string[]
  setSortingValues: (values: string[]) => void
}

export const SortingValueElement = ({
  sortingValues,
  setSortingValues,
}: Props) => {
  // This is will create an empty Flex for potential sorting values
  // That way all other content does not move when sorting values are added.

  const removeValue = (value: string) => {
    setSortingValues(sortingValues.filter((item) => item !== value))
  }

  const removeAll = () => setSortingValues([])

  return (
    <Flex minH={"50px"} w={"100%"} wrap={"wrap"}>
      {sortingValues.length > 0 && (
        <Button
          variant={"gentleWhite"}
          rightIcon={<DeleteIcon />}
          onClick={removeAll}
        >
          Remove All
        </Button>
      )}

      {sortingValues.map((value) => {
        return (
          <Button
            key={value}
            variant={"gentleWhite"}
            rightIcon={<SmallCloseIcon />}
            onClick={() => removeValue(value)}
          >
            {value}
          </Button>
        )
      })}
    </Flex>
  )
}
