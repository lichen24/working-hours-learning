import {
  Divider,
  Flex,
  Heading,
  Spacer,
  Tab,
  TabList,
  Tabs,
} from "@chakra-ui/react"

import type { TabsType } from "@/pages/varaus-app/homePage/HomePage"
import type { ReservableType } from "@/types/varaus-app/enums"
import type { ReactElement } from "react"
import { BsList } from "react-icons/bs"
import { Filter } from "./filter"
import { SearchBar } from "./search-bar"
import { SortingValueElement } from "./sorting-value-element"

interface Props {
  sortingValues: string[]
  setSortingValues: (values: string[]) => void
  nameSearchValue?: string
  setNameSearchValue: (value: string) => void
  heading: string
  filter: FilterCategories[]
  tabs?: TabsType[]
  setDeviceType?: (value: ReservableType) => void
}

export interface FilterCategories {
  icon?: ReactElement
  label: string
  content: {
    [key: string]: string[]
  }
}

export const SearchAndFilterElement = ({
  // TODO: Filter menu closes on select
  // TODO: Make items go nicely on two rows on smaller screens
  sortingValues,
  setSortingValues,
  nameSearchValue,
  setNameSearchValue,
  heading,
  filter,
  tabs,
  setDeviceType,
}: Props) => {
  if (!tabs) {
    tabs = []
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
        {heading}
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
          nameSearchValue={nameSearchValue ?? ""}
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
          <Flex
            direction="row"
            justifyContent={"space-between"}
            flexGrow={2}
            paddingLeft={"3%"}
            paddingRight={"8%"}
          >
            <Flex flexGrow={0.5}>
              {filter.map((filter) => (
                <Filter
                  key={filter.label}
                  icon={filter.icon || <BsList />}
                  label={filter.label}
                  content={filter.content}
                  closeOnSelect={false}
                  sortingValues={sortingValues}
                  setSortingValues={setSortingValues}
                />
              ))}
            </Flex>
            <Flex flexGrow={0.6}>
              <Tabs variant="enclosed" size="lg">
                <TabList>
                  {tabs.map((tab) => (
                    <Tab
                      onClick={() => {
                        setDeviceType!(tab.reservableType)
                      }}
                      _selected={{
                        color: "firma.main",
                        borderBottom: "2px solid",
                      }}
                      key={tab.label}
                    >
                      {tab.label}
                    </Tab>
                  ))}
                </TabList>
              </Tabs>
            </Flex>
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
