import { Heading, Flex } from "@chakra-ui/react"
import PageContainer from "../../components/PageContainer"
import { HeroImage } from "../../components/HeroImage"
import projectsPageHero from "../../assets/projectsPageHero.png"
import { SearchBar } from "./components/SearchBar"

interface SearchAndFilterElementProps {
  sortingValues: string[]
  setSortingValues: (values: string[]) => void
  setNameSearchValue: (value: string) => void
}

const Staff:React.FC<SearchAndFilterElementProps> = ({
  sortingValues,
  setSortingValues,
  setNameSearchValue,}) => {
  return (
    <PageContainer>
      <HeroImage img={projectsPageHero}></HeroImage>

      <Flex
      direction="column"
      top="-180px"
      position="relative"
      w={"80%"}
      maxW="80%"
      >
        <Heading color="white" mt="20px" mb="20px">
          Staff
        </Heading>
      </Flex>

      <Flex
        bg="white"
        borderRadius="40px"
        padding="20px"
        mt="20px"
        mb="20px"
        w="80%"
        direction="column"
        shadow="0px 2px 2px rgba(0, 0, 0, 0.15)"
        position="relative"
        top="-150px"
      >
        <SearchBar
        setSortingValues={setSortingValues}
        setNameSearchValue={setNameSearchValue}
        ></SearchBar>
      </Flex>
      


    </PageContainer>
  )
}

export default Staff
