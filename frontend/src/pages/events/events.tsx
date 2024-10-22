import { Heading, Box, Text, Flex } from "@chakra-ui/react"
import { PageContainer } from "../../components/page-container"
import { HeroImage } from "../../components/hero-image"
import projectsPageHero from "../../assets/projects-page-hero.png"
// import FacebookCard from './components/media/FacebookCard'
import { InstagramCard } from "./components/components/instagram-card"
import { EventsPage } from "./components/events-page"
import { OthersCard } from "./components/components/others-card"

export const Events = () => {
  return (
    <PageContainer>
      <Flex justifyContent="flex-start" alignItems="center">
        <HeroImage img={projectsPageHero} />
        <Heading
          color="white"
          // fontSize="0px"
          position="absolute"
          transform="translateX(30%)"
          p={4}
          borderRadius="md"
        >
          Social and Events
        </Heading>
      </Flex>

      <Box
        width="100%"
        textAlign="left"
        p="10"
        flexWrap="wrap"
        transform="translateX(3%)"
      >
        <Heading size="lg" mb={3}>
          Events
        </Heading>
        <Text mb={5}>
          Lorem Ipsum has been the industry's standard dummy text.
        </Text>
      </Box>

      <Flex width="95%" maxWidth="1400px" flexDirection={["column", "row"]}>
        <EventsPage />
      </Flex>

      <Box
        width="100%"
        textAlign="left"
        p="10"
        flexWrap="wrap"
        transform="translateX(3%)"
      >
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
    </PageContainer>
  )
}
