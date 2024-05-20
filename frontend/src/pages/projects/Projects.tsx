import { useEffect, useState } from "react"
import PageContainer from "../../components/PageContainer"
import { HeroImage } from "../../components/HeroImage"
import projectsPageHero from "../../assets/projectsPageHero.png"
import { SearchAndFilterElement } from "./components/SearchAndFilterElement"
import { Heading, Flex, Text } from "@chakra-ui/react"
import { ProjectContainer } from "./components/ProjectContainer.tsx"
import { Link } from "@tanstack/react-router"

export default function Projects() {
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
      projectName: "Project Gate 2.0",
      description:
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.",
      projectStatus: "Ongoing",
      position: "No open positions",
      projectType: "Internal",
      languages: ["English"],
      participants: [
        {
          id: 1,
          name: "Tauno Ykkönen",
          role: "Project Manager",
          profileLink: "profileLink1",
        },
        {
          id: 2,
          name: "Liisa Kakkonen",
          role: "Frontend Developer",
          profileLink: "profileLink2",
        },
        {
          id: 3,
          name: "Toni Kolmonen",
          role: "Backend Developer",
          profileLink: "profileLink3",
        },
      ],
      technologies: [
        "React",
        "Figma",
        "TypeScript",
        "Node.js",
        "MariaDB",
        "MySQL",
        "Prisma",
      ],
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
        top={"-180px"} // 'SearchAndFilterElement' is moved on top of the hero image - this has to follow :)
      >
        <Heading lineHeight={"84px"}>Find More Projects</Heading>
        <Text color={"firma.shade"}>
          Lorem Ipsum has been the industry's standard dummy text
        </Text>

        <Link>
          <ProjectContainer data={projectDummyData[0]} />
        </Link>
      </Flex>
    </PageContainer>
  )
}
