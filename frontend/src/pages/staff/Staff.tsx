import { Heading, Flex, Text } from "@chakra-ui/react"
import PageContainer from "../../components/PageContainer"
import { HeroImage } from "../../components/HeroImage"
import projectsPageHero from "../../assets/projectsPageHero.png"
import { SearchBar } from "./components/SearchBar"
import { StaffContainer } from "./components/StaffContainer"
import { useEffect, useState } from "react"
import { Route } from "../../routes/staff.lazy"
import { StaffProfileWithRole } from "../../types/StaffProps"

export default function Staff() {
  const staff = Route.useLoaderData<StaffProfileWithRole>()
  const [sortingValues, setSortingValues] = useState<string[]>([])
  const [nameSearchValue, setNameSearchValue] = useState<string>("")
  const [staffShowing, setStaffShowing] = useState<StaffProfileWithRole>(staff)

  //Using to search staff by name
  useEffect(() => {
    const filteredStaff: StaffProfileWithRole = {
      teachers: staff.teachers.filter(
        (s) =>
          s.firstName.toLowerCase().includes(nameSearchValue.toLowerCase()) ||
          s.lastName.toLowerCase().includes(nameSearchValue.toLowerCase())
      ),
      projectManager: staff.projectManager.filter(
        (s) =>
          s.firstName.toLowerCase().includes(nameSearchValue.toLowerCase()) ||
          s.lastName.toLowerCase().includes(nameSearchValue.toLowerCase())
      ),
      developers: staff.developers.filter(
        (s) =>
          s.firstName.toLowerCase().includes(nameSearchValue.toLowerCase()) ||
          s.lastName.toLowerCase().includes(nameSearchValue.toLowerCase())
      ),
      designers: staff.designers.filter(
        (s) =>
          s.firstName.toLowerCase().includes(nameSearchValue.toLowerCase()) ||
          s.lastName.toLowerCase().includes(nameSearchValue.toLowerCase())
      ),
      mentors: staff.mentors.filter(
        (s) =>
          s.firstName.toLowerCase().includes(nameSearchValue.toLowerCase()) ||
          s.lastName.toLowerCase().includes(nameSearchValue.toLowerCase())
      ),
      qa: [],
      some: [],
    }
    setStaffShowing(filteredStaff)
  }, [nameSearchValue, staff])

  const getStaffCount = (staff: StaffProfileWithRole) => {
    return (
      staff.teachers.length +
      staff.projectManager.length +
      staff.developers.length +
      staff.designers.length +
      staff.mentors.length
      //TODO add qa and some
    )
  }

  const staffCount = getStaffCount(staffShowing)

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
      <StaffContainer staff={staffShowing} />
    </PageContainer>
  )
}
