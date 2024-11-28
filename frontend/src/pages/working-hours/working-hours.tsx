import { Heading, Flex } from "@chakra-ui/react"
import { PageContainer } from "../../components/page-container"
import { HeroImage } from "../../components/hero-image"
import projectsPageHero from "../../assets/working-hours-page-hero.png"

export const WorkingHours = () => {
  return (
    <PageContainer>
       <Flex justifyContent="flex-start" alignItems="center">
        <HeroImage img={projectsPageHero} />
        <Heading
          color="white"
          position="absolute"
          transform="translateX(30%)"
          p={4}
          borderRadius="md"
        >
         Comming Soon!
        </Heading>
      </Flex>
    </PageContainer>
  )
}
