import { 
  Heading, 
  Flex, 
  Text,
  TableContainer, 
  } from "@chakra-ui/react"
import PageContainer from "../../components/PageContainer"
import { HeroImage } from "../../components/HeroImage"
import projectsPageHero from "../../assets/projectsPageHero.png"
import { SearchBar } from "./components/SearchBar"
import { StaffContainer } from "./components/StaffContainer"
import { useState } from "react"




const Staff:React.FC = () => {
  const [sortingValues, setSortingValues] = useState<string[]>([]);
  const [nameSearchValue, setNameSearchValue] = useState<string>("");
  return (
    <PageContainer>
      <HeroImage img={projectsPageHero}></HeroImage>

      <Flex
      direction="column"
      top="-150px"
      position="relative"
      w={"80%"}
      maxW="80%"
      >
        <Heading color="white" mt="20px" mb="20px">
          Staffs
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

      <Flex
        mt="20px"
        mb="20px"
        w="80%"
        position="relative"
        direction="column"
        top="-100px"
      >
        <Heading>
        Staff Members
        </Heading>
        <Text 
          color={"firma.shade"}
          fontSize={"14px"}
          lineHeight={"24px"}
          fontWeight={"500"}
        >
          Lorem Ipsum has been the industry's standard dummy text
        </Text>
      </Flex>
      <StaffContainer></StaffContainer>
    </PageContainer>
  )
}

export default Staff
