import { HeroImage } from "@/components/hero-image"
import {
  FilterCategories,
  SearchAndFilterElement,
} from "@/components/search-bar/search-and-filter-element"
import { ReservableType } from "@/types/varaus-app/enums"
import { Box, Flex } from "@chakra-ui/react"
import { useState } from "react"
import projectsPageHero from "../../../assets/projects-page-hero.png"
import { PageContainer } from "../../../components/page-container"
import ItemsList from "./components/ItemsList"

export interface TabsType {
  label: string
  reservableType: ReservableType
}

const HomePage = () => {
  const [sortingValues, setSortingValues] = useState<string[]>([])
  const [nameSearchValue, setNameSearchValue] = useState("")
  const [page, setPage] = useState<ReservableType>("Computer")

  const tabs: TabsType[] = [
    { label: "Computers", reservableType: "Computer" },
    { label: "Items", reservableType: "Item" },
    { label: "Meeting Spaces", reservableType: "MeetingSpace" },
    { label: "My Bookings", reservableType: "Reservations" },
  ]

  const filter: FilterCategories[] = [
    {
      label: "What to show",
      content: { "Reserve Status": ["Not reserved"] },
    },
  ]

  return (
    <PageContainer>
      <HeroImage img={projectsPageHero} />
      <SearchAndFilterElement
        heading={"VarausApp"}
        sortingValues={sortingValues}
        setSortingValues={setSortingValues}
        setNameSearchValue={setNameSearchValue}
        filter={filter}
        tabs={tabs}
        setDeviceType={setPage}
      />
      <Flex
        direction={"column"}
        textAlign={"left"}
        w={"80%"}
        maxW="80%"
        position={"relative"}
        top={"-180px"} // 'SearchAndFilterElement' is moved on top of the hero image - this has to follow :)
      >
        <Box w="100%">
          <ItemsList
            type={page}
            sortingValues={sortingValues}
            nameSearchValue={nameSearchValue}
          />
        </Box>
      </Flex>
    </PageContainer>
  )
}

export default HomePage
