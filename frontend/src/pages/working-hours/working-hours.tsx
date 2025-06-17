import { Flex, Heading } from "@chakra-ui/react"
import projectsPageHero from "../../assets/working-hours-page-hero.png"
import { HeroImage } from "../../components/hero-image"
import { PageContainer } from "../../components/page-container"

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
          Coming Soon!
        </Heading>
      </Flex>
    </PageContainer>
  )
}
