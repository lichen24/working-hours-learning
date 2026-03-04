import { SearchBar } from "@/components/search-bar/search-bar"
import { Flex, Heading, Text } from "@chakra-ui/react"
import { useNavigate, useSearch } from "@tanstack/react-router"
import { useCallback } from "react"
import projectsPageHero from "../../assets/projects-page-hero.png"
import { HeroImage } from "../../components/hero-image"
import { PageContainer } from "../../components/page-container"
import { Route } from "../../routes/_auth/staff"
import { StaffContainer } from "./components/staff-container"

export const Staff = () => {
  const search = useSearch({ strict: false })
  const navigate = useNavigate()
  const { staff } = Route.useLoaderData()
  const { name } = search

  const setNameSearchValue = useCallback(
    (newName: string) => {
      navigate({
        to: ".",
        search: {
          ...search,
          name: newName || undefined,
        },
      })
    },
    [navigate, search]
  )

  return (
    <PageContainer>
      <Flex direction="column" justifyContent="center" w="100%" mx="auto">
        <HeroImage img={projectsPageHero} />
      </Flex>

      <Flex
        direction="column"
        top="-150px"
        position="relative"
        w="80%"
        maxW="80%"
      >
        <Heading color="white" mt="20px" mb="20px">
          Staff
        </Heading>
      </Flex>

      <Flex
        bg="white"
        borderRadius="40px"
        p={{ base: "15px", md: "20px" }}
        my="20px"
        w={{ base: "95%", md: "80%" }}
        direction="column"
        shadow="0px 2px 2px rgba(0, 0, 0, 0.15)"
        position="relative"
        top="-150px"
        justifyContent="center"
      >
        <SearchBar
          nameSearchValue={name}
          setNameSearchValue={setNameSearchValue}
        />
      </Flex>

      <Flex
        position="relative"
        top="-120px"
        w="80%"
        direction="column"
        justifyContent="center"
      >
        <Heading lineHeight={"64px"}>Staff Members</Heading>

        <Text color="firma.shade" fontSize="14px" fontWeight="500" mb={"20px"}>
          Here are all the wonderful staff in theFIRMA
        </Text>

        <StaffContainer staff={staff} nameSearchValue={name || ""} />
      </Flex>
    </PageContainer>
  )
}
