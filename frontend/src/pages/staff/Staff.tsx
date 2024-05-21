import { Heading } from "@chakra-ui/react"
import PageContainer from "../../components/PageContainer"
import { HeroImage } from "../../components/HeroImage"
import projectsPageHero from "../../assets/projectsPageHero.png"

function Staff() {
  return (
    <PageContainer>
      <HeroImage img={projectsPageHero}></HeroImage>
      <Heading>Staff</Heading>
    </PageContainer>
  )
}

export default Staff
