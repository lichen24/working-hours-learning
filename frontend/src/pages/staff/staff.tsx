import { Heading, Flex, Text } from "@chakra-ui/react"
import { PageContainer } from "../../components/page-container"
import { HeroImage } from "../../components/hero-image"
import projectsPageHero from "../../assets/projects-page-hero.png"
import { SearchBar } from "./components/SearchBar"
import { StaffContainer } from "./components/StaffContainer"
import { useEffect, useState } from "react"
import { Route } from "../../routes/_auth/staff/index.lazy"
import { StaffProfileWithRole } from "../../types/StaffProps"
import { useFilteredStaff } from "./components/useFilteredStaff"

export default function Staff() {
  const staff = Route.useLoaderData<StaffProfileWithRole>()
  const [, setSortingValues] = useState<string[]>([])
  const [nameSearchValue, setNameSearchValue] = useState<string>("")
  const [activeIndexTab, setActiveIndexTab] = useState(0)
  const [searchPerformed, setSearchPerformed] = useState(false)
  const { staffShowing, staffCount } = useFilteredStaff(staff, nameSearchValue)
  const [hasSearched, setHasSearched] = useState(false)

  //use to reset tab index to 0 so alway show the first tab after search
  useEffect(() => {
    if (nameSearchValue && !searchPerformed) {
      setActiveIndexTab(0)
      setSearchPerformed(true)
      setHasSearched(true)
    }
  }),
    [nameSearchValue, searchPerformed]
  useEffect(() => {
    setSearchPerformed(false)
    setHasSearched(false)
  }, [nameSearchValue])

  return (
    <PageContainer>
      <HeroImage img={projectsPageHero}></HeroImage>

      <Flex
        direction="column"
        top="-150px"
        position="relative"
        w="80%"
        maxW="80%"
      >
        <Heading color="white" mt="20px" mb="20px">
          Staffs
        </Heading>
      </Flex>

      <Flex
        bg="white"
        borderRadius="40px"
        padding="20px"
        mt="20px"
        mb="20px"
        w="80%"
        direction="column"
        shadow="0px 2px 2px rgba(0, 0, 0, 0.15)"
        position="relative"
        top="-150px"
      >
        <SearchBar
          setSortingValues={setSortingValues}
          setNameSearchValue={setNameSearchValue}
        ></SearchBar>
      </Flex>

      <Flex
        mt="20px"
        mb="20px"
        w="80%"
        position="relative"
        direction="column"
        top="-100px"
      >
        <Heading>Staff Members</Heading>
        <Text
          color="firma.shade"
          fontSize="14px"
          lineHeight="24px"
          fontWeight="500"
        >
          Here are all the wonderful staff in theFIRMA
        </Text>
        {nameSearchValue && (
          <>
            <Text mt="10px" fontSize="16px" fontWeight="bold">
              {staffCount} staff found:
            </Text>
            <Text
              color="firma.shade"
              fontSize="14px"
              lineHeight="24px"
              fontWeight="500"
            >
              {staffShowing.teachers.length} Teachers,
              {staffShowing.projectManager.length} Project Managers,
              {staffShowing.developers.length} Developers,
              {staffShowing.designers.length} Designers,
              {staffShowing.mentors.length} Mentors
            </Text>
          </>
        )}
      </Flex>
      <StaffContainer
        staff={staffShowing}
        activeIndexTab={activeIndexTab}
        setActiveIndexTab={setActiveIndexTab}
        hasSearched={hasSearched}
      />
    </PageContainer>
  )
}
