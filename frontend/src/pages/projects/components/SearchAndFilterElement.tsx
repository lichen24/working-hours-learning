import {
  Divider,
  Flex,
  Icon,
  Center,
  Heading,
  Spacer,
  Hide,
} from "@chakra-ui/react"
import { SearchBar } from "./SearchBar"
import { Filter } from "./Filter"
import { SortingValueElement } from "./SortingValueElement"

interface SearchAndFilterElementProps {
  sortingValues: string[]
  setSortingValues: (values: string[]) => void
  setNameSearchValue: (value: string) => void
}

export const SearchAndFilterElement: React.FC<SearchAndFilterElementProps> = ({
  sortingValues,
  setSortingValues,
  setNameSearchValue,
}) => {
  // All of the filter components
  //

  const VerticalDivider: React.FC = () => (
    <Center>
      <Divider orientation="vertical" h="35px" pr="4px" mt="10px" pb="10px" />
    </Center>
  )

  const ProjectStatus: React.FC = () => (
    <Filter
      icon={<Icon />}
      label={"Project Status"}
      content={["Ongoing", "Upcoming", "Ended"]}
      closeOnSelect={false}
      sortingValues={sortingValues}
      setSortingValues={setSortingValues}
    />
  )

  const Position: React.FC = () => (
    <Filter
      icon={<Icon />}
      label={"Positions"}
      content={["Open positions", "No open positions"]}
      closeOnSelect={true}
      sortingValues={sortingValues}
      setSortingValues={setSortingValues}
    />
  )

  const ProjectType: React.FC = () => (
    <Filter
      icon={<Icon />}
      label={"Project Type"}
      content={["Internal", "External"]}
      closeOnSelect={true}
      sortingValues={sortingValues}
      setSortingValues={setSortingValues}
    />
  )

  const Technology: React.FC = () => (
    <Filter
      icon={<Icon />}
      label={"Roles"}
      content={[
        "Backend",
        "Frontend",
        "Fullstack",
        "Database",
        "Design",
        "Project Management",
      ]}
      closeOnSelect={false}
      sortingValues={sortingValues}
      setSortingValues={setSortingValues}
    />
  )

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

            <Position />

            <Hide breakpoint="(max-width: 1180px)">
              <VerticalDivider />
            </Hide>
          </Flex>

          <Flex direction="row" flexGrow={1} justifyContent={"space-between"}>
            <ProjectType />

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
