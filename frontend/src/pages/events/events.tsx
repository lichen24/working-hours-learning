import { Heading, Box, Text, Flex } from "@chakra-ui/react"
import { PageContainer } from "../../components/page-container"
import { HeroImage } from "../../components/hero-image"
import projectsPageHero from "../../assets/projects-page-hero.png"
// import FacebookCard from './components/media/FacebookCard'
import { InstagramCard } from "./components/components/instagram-card"
import { OthersCard } from "./components/components/others-card"
import { EventsPage } from "./components/events-page"

export const Events = () => {
  return (
    <PageContainer>
      <HeroImage img={projectsPageHero} />
      <Flex
        direction="column"
        top="-150px"
        position="relative"
        w="80%"
        maxW="80%"
      >
        <Heading color="white" p={4} borderRadius="md">
          Social and Events
        </Heading>
      </Flex>
      <>
        <Box display="flex-wrap" mr="auto" ml="175px" mt="-40px">
          <Heading size="lg" mb={3}>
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
        <Box
          mt="20px"
          display="flex"
          justifyContent="center"
          gap="20px"
          flexWrap="wrap"
        >
          {/* <FacebookCard/> */}
          <InstagramCard />
          <InstagramCard />
          <OthersCard />
        </Box>
      </>
    </PageContainer>
  )
}
