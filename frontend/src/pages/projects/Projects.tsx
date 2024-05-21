import { useEffect, useState } from "react"
import PageContainer from "../../components/PageContainer"
import { HeroImage } from "../../components/HeroImage"
import projectsPageHero from "../../assets/projectsPageHero.png"
import { SearchAndFilterElement } from "./components/SearchAndFilterElement"
import { Heading, Flex, Text } from "@chakra-ui/react"
import { ProjectContainer } from "./components/ProjectContainer.tsx"
import { Link } from "@tanstack/react-router"

// ../../services
import { projectsData } from "../../services/dummyData/projects"

export default function Projects() {
  const [sortingValues, setSortingValues] = useState<string[]>([])
  const [nameSearchValue, setNameSearchValue] = useState<string>("")

  // useEffect(() => {
  //   console.log("Sorting values:", sortingValues)
  // }, [sortingValues])

  // useEffect(() => {
  //   console.log("Name search value:", nameSearchValue)
  // }, [nameSearchValue])

  return (
    <PageContainer>
      <HeroImage img={projectsPageHero} />

      <SearchAndFilterElement
        sortingValues={sortingValues}
        setSortingValues={setSortingValues}
        setNameSearchValue={setNameSearchValue}
      />

      <Flex
        direction={"column"}
        textAlign={"left"}
        w={"80%"}
        maxW="80%"
        position={"relative"}
        top={"-180px"} // 'SearchAndFilterElement' is moved on top of the hero image - this has to follow :)
      >
        <Heading lineHeight={"84px"}>Find More Projects</Heading>
        <Text color={"firma.shade"} mb={"10px"}>
          Lorem Ipsum has been the industry's standard dummy text
        </Text>

        {projectsData.map((project) => (
          <Link
            key={project.id}
            to={`/projects/$projectId`}
            params={{ projectId: project.id.toString() }}
          >
            <ProjectContainer data={project} />
          </Link>
        ))}
      </Flex>
    </PageContainer>
  )
}
