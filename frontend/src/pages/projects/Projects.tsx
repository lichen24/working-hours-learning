import { useEffect, useState } from "react"
import PageContainer from "../../components/PageContainer"
import { HeroImage } from "../../components/HeroImage"
import projectsPageHero from "../../assets/projectsPageHero.png"
import { SearchAndFilterElement } from "./components/SearchAndFilterElement"
import { Heading, Flex, Text } from "@chakra-ui/react"
import { ProjectContainer } from "./components/ProjectContainer.tsx"

function Projects() {
  const [sortingValues, setSortingValues] = useState<string[]>([])
  const [nameSearchValue, setNameSearchValue] = useState<string>("")

  // useEffect(() => {
  //   console.log("Sorting values:", sortingValues)
  // }, [sortingValues])

  // useEffect(() => {
  //   console.log("Name search value:", nameSearchValue)
  // }, [nameSearchValue])

  const projectDummyData = [
    {
      id: 1,
      projectName: "Project Name 1",
      description:
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.",
      projectStatus: "Ongoing",
      position: "Open positions",
      projectType: "Internal",
      languages: ["English", "Finnish"],
      participants: [
        {
          id: 1,
          name: "Participant 1",
          role: "Role 1",
          profileLink: "profileLink1",
        },
        {
          id: 2,
          name: "Participant 2",
          role: "Role 2",
          profileLink: "profileLink2",
        },
      ],
      technologies: ["React", "UI/UX Design"],
    },
  ]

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
        top={"-180px"}
      >
        <Heading lineHeight={"84px"}>Find More Projects</Heading>
        <Text color={"firma.shade"}>
          Lorem Ipsum has been the industry's standard dummy text
        </Text>

        <ProjectContainer data={projectDummyData[0]} />
      </Flex>
    </PageContainer>
  )
}

export default Projects
