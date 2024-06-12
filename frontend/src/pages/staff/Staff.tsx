import { 
  Heading, 
  Flex, 
  Text,
  } from "@chakra-ui/react"
import PageContainer from "../../components/PageContainer"
import { HeroImage } from "../../components/HeroImage"
import projectsPageHero from "../../assets/projectsPageHero.png"
import { SearchBar } from "./components/SearchBar"
import { StaffContainer } from "./components/StaffContainer"
import { useEffect, useState } from "react"
import { Route } from "../../routes/staff.lazy"
import { StaffProfileWithRole } from "../../types/StaffProps"





export default function Staff(){
  const staff = Route.useLoaderData<StaffProfileWithRole>()
  const [sortingValues, setSortingValues] = useState<string[]>([]);
  const [nameSearchValue, setNameSearchValue] = useState<string>("");
  const [staffShowing, setStaffShowing] = useState<StaffProfileWithRole>(staff);

  useEffect(() => {
    const filterStaffByName = (name: string, staff: StaffProfileWithRole): StaffProfileWithRole => {
      const lowerCaseName = name.toLowerCase();
      const filteredStaff: StaffProfileWithRole = {
        teachers: staff.teachers.filter(staffMember => `${staffMember.firstName} ${staffMember.lastName}`.toLowerCase().includes(lowerCaseName)
        ),
        projectManager: staff.projectManager.filter(staffMember => `${staffMember.firstName} ${staffMember.lastName}`.toLowerCase().includes(lowerCaseName)
        ),
        developers: staff.developers.filter(staffMember => `${staffMember.firstName} ${staffMember.lastName}`.toLowerCase().includes(lowerCaseName)
        ),
        designers: staff.designers.filter(staffMember => `${staffMember.firstName} ${staffMember.lastName}`.toLowerCase().includes(lowerCaseName)
        ),
        mentors: staff.mentors.filter(staffMember => `${staffMember.firstName} ${staffMember.lastName}`.toLowerCase().includes(lowerCaseName)
        ),
        qa: [],
        some: []
      };
      return filteredStaff;
    };

    setStaffShowing(filterStaffByName(nameSearchValue, staff));
  }, [nameSearchValue, staff]);

  return (
    <PageContainer>
      <HeroImage img={projectsPageHero}></HeroImage>

      <Flex
      direction="column"
      top="-150px"
      position="relative"
      w={"80%"}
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
        <Heading>
          Staff Members
        </Heading>
        <Text 
          color={"firma.shade"}
          fontSize={"14px"}
          lineHeight={"24px"}
          fontWeight={"500"}
        >
          Here are all the wonderful staff in our organization
        </Text>
      </Flex>
      <StaffContainer staff={staffShowing} />
    </PageContainer>
  )
}

