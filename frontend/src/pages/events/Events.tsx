import { Heading, Box, Text } from "@chakra-ui/react"
import PageContainer from "../../components/PageContainer"
import { HeroImage } from "../../components/HeroImage"
import projectsPageHero from "../../assets/projectsPageHero.png"
// import FacebookCard from './components/media/FacebookCard'
import { InstagramCard } from "./components/components/InstagramCard"
import { EventsPage } from "./components/EventsPage"
import { OthersCard } from "./components/components/OthersCard"

export const Events = () => {
  return (
    <PageContainer>
      <HeroImage img={projectsPageHero} />
      <>
        <Box display="flex-wrap" mr="auto" ml="175px" mt="20px">
          <Heading size="lg" mb={4}>
            Events
          </Heading>
          <Text mb={5}>
            Lorem Ipsum has been the industry's standard dummy text.
          </Text>
        </Box>
        <Box display="flex" flexWrap="wrap" m="60px">
          <Box display="flex" flexWrap="wrap">
            <EventsPage />
          </Box>
        </Box>
      </>
      <>
        <Box display="flex-wrap" mr="auto" ml="175px" mt="20px">
          <Heading>Social Media</Heading>
          <Text color="gray" fontSize="15px" fontWeight="400" mt="10px">
            Lorem ipsum dolor, sit amet consectetur adipisicing elit.
          </Text>
        </Box>
        <Box mt="20px" display="flex" justifyContent="center" gap="40px">
          {/* <FacebookCard

          /> */}
          <InstagramCard />
          <InstagramCard />
          <OthersCard />
        </Box>
      </>
    </PageContainer>
  )
}
