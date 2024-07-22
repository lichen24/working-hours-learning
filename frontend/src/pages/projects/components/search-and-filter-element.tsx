import {
  Divider,
  Flex,
  Icon,
  Center,
  Heading,
  Spacer,
  Hide,
} from "@chakra-ui/react"
import { SearchBar } from "./search-bar"
import { Filter } from "./filter"
import { SortingValueElement } from "./sorting-value-element"
import {
  projectStatuses,
  positions,
  projectTypes,
  languages,
  roles,
  technologies,
} from "../../../config/constants"
import { BsGear, BsList, BsPeople, BsCode } from "react-icons/bs"

interface SearchAndFilterElementProps {
  sortingValues: string[]
  setSortingValues: (values: string[]) => void
  setNameSearchValue: (value: string) => void
}

export const SearchAndFilterElement = ({
  // TODO: Filter menu closes on select
  // TODO: Make items go nicely on two rows on smaller screens

  sortingValues,
  setSortingValues,
  setNameSearchValue,
}: SearchAndFilterElementProps) => {
  const VerticalDivider = () => {
    return (
      <Center>
        <Divider orientation="vertical" h="35px" pr="4px" mt="10px" pb="10px" />
      </Center>
    )
  }

  const ProjectStatus = () => {
    return (
      <Filter
        icon={<BsGear />}
        label={"Project Status"}
        content={{
          "Project Status": projectStatuses,
          Positions: positions,
        }}
        closeOnSelect={false}
        sortingValues={sortingValues}
        setSortingValues={setSortingValues}
      />
    )
  }

  const ProjectType = () => {
    return (
      <Filter
        icon={<BsList />}
        label={"Project Type"}
        content={{
          "Project Type": projectTypes,
          Language: languages,
        }}
        closeOnSelect={false}
        sortingValues={sortingValues}
        setSortingValues={setSortingValues}
      />
    )
  }

  const Roles = () => {
    return (
      <Filter
        icon={<BsPeople />}
        label={"Roles"}
        content={{
          "Roles In Open Positions": roles,
        }}
        closeOnSelect={false}
        sortingValues={sortingValues}
        setSortingValues={setSortingValues}
      />
    )
  }

  const Technology = () => {
    return (
      <Filter
        icon={<BsCode />}
        label={"Technologies"}
        content={{
          Technologies: technologies,
        }}
        closeOnSelect={false}
        sortingValues={sortingValues}
        setSortingValues={setSortingValues}
      />
    )
  }

  return (
    <Flex
      direction="column"
      top="-180px"
      position="relative"
      w={"80%"}
      maxW="80%"
    >
      <Heading color="white" mt="20px" mb="20px">
        Projects
      </Heading>
      <Flex
        bg="white"
        borderRadius="40px"
        padding="20px"
        mt="20px"
        mb="20px"
        w="100%"
        direction="column"
        shadow="0px 2px 2px rgba(0, 0, 0, 0.15)"
      >
        <SearchBar
          setSortingValues={setSortingValues}
          setNameSearchValue={setNameSearchValue}
        />
        <Divider pt="10px" />
        <Spacer pt="10px" />
        <Flex
          direction="row"
          w={"100%"}
          flexWrap={"wrap"}
          pt="8px"
          flexGrow={2}
        >
          <Flex direction="row" flexGrow={1} justifyContent={"space-between"}>
            <ProjectStatus />
            <VerticalDivider />
            <ProjectType />
            <Hide breakpoint="(max-width: 950px)">
              <VerticalDivider />
            </Hide>
          </Flex>
          <Flex direction="row" flexGrow={1} justifyContent={"space-between"}>
            <Roles />
            <VerticalDivider />
            <Technology />
          </Flex>
        </Flex>
      </Flex>
      <SortingValueElement
        sortingValues={sortingValues}
        setSortingValues={setSortingValues}
      />
    </Flex>
  )
}
