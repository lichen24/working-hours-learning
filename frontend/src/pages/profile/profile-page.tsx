import {
  Flex,
  Heading,
  Icon,
  Image,
  Tab,
  TabList,
  TabPanel,
  TabPanels,
  Tabs,
  Text,
} from "@chakra-ui/react"
import { useEffect } from "react"
import defaultProfileBg from "../../assets/default-profile-bg.png"
import { PageContainer } from "../../components/page-container"
import { Route } from "../../routes/_auth/profile.$profileId"
import { Biography } from "./components/biography"
import { CurrentProjects } from "./components/current-projects"
import { OpenApplications } from "./components/open-applications"
import { ProjectHistory } from "./components/project-history"

const IconText = ({ children }: React.PropsWithChildren) => {
  return (
    <Flex align={"center"} gap={2} flexShrink={0} mr={"20px"}>
      {children}
    </Flex>
  )
}

export const Profile = () => {
  const profile = Route.useLoaderData()

  const name = `${profile.firstName} ${profile.lastName}`

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <PageContainer>
      <Flex
        w={{ sm: "100%", md: "80%" }}
        border={"1px solid #E9ECEF"}
        minH={"80vh"}
        direction={"column"}
        alignItems={"center"}
        mt={"50px"}
      >
        <Flex minH={"150px"} maxH={"250px"}>
          <Image src={defaultProfileBg} alt={name} />{" "}
        </Flex>

        {/* Profile img, name, and other info */}
        <Flex
          w={{ sm: "90%", md: "85%" }}
          top={{ sm: "-50px", md: "-75px" }}
          position={"relative"}
          align={"center"}
        >
          <Image
            src={profile.profileImage}
            bg={"white"}
            borderRadius={"full"}
            border={"4px solid"}
            borderColor={"firma.whiteBg"}
            alt={name + " profile picture"}
            h={{ sm: "100px", md: "150px" }}
          />

          <Flex direction={"column"} ml={"20px"} h={"90px"} w={"full"}>
            {/* Make sure the white text is visible */}
            <Flex>
              <Heading
                color={"white"}
                bg={"rgb(0,0,0,0.5)"}
                boxShadow={"0px 0px 4px 4px rgba(0,0,0,0.5)"}
                size={"lg"}
              >
                {name}
              </Heading>
            </Flex>

            <Flex
              color={"firma.shade"}
              align={"center"}
              mt={"20px"}
              wrap={"wrap"}
            >
              <IconText>
                <Icon />

                <Text
                  _hover={{
                    color: "firma.text",
                    textDecoration: "underline #6473FF",
                  }}
                >
                  <a href={`mailto:${profile.email}`}>{profile.email}</a>
                </Text>
              </IconText>

              <IconText>
                <Icon />

                <Text>
                  {/* FIXME: add track suffix. examples: O, I, H, - PTIVIS23O, PTIVIS23I, PTIVIS23H */}
                  Class:{" "}
                  {`${profile.studentProfile?.studyTrack}${String(profile.studentProfile?.enrollmentYear).slice(2)}`}
                </Text>
              </IconText>

              <IconText>
                <Icon />

                <Text>
                  Graduated:{" "}
                  {profile.studentProfile?.hasGraduated ? "Yes" : "No"}
                </Text>
              </IconText>

              <IconText>
                <Icon />

                <Text>Available: {profile.isAvailable ? "Yes" : "No"}</Text>
              </IconText>
            </Flex>
          </Flex>
        </Flex>

        {/* Tabs */}
        <Flex
          w={{ sm: "90%", md: "85%" }}
          position={"relative"}
          top={{ sm: "-50px", md: "-75px" }}
          mt={"20px"}
        >
          <Tabs isLazy w={"full"}>
            <TabList>
              <Tab
                _selected={{
                  color: "firma.main",
                  borderBottom: "2px solid",
                }}
              >
                Biography
              </Tab>
              <Tab
                _selected={{
                  color: "firma.main",
                  borderBottom: "2px solid",
                }}
              >
                Current Projects
              </Tab>

              <Tab
                _selected={{
                  color: "firma.main",
                  borderBottom: "2px solid",
                }}
              >
                Project History
              </Tab>

              <Tab
                _selected={{
                  color: "firma.main",
                  borderBottom: "2px solid",
                }}
              >
                Open Applications
              </Tab>
            </TabList>

            <TabPanels>
              <TabPanel>
                <Biography
                  profileId={profile.id}
                  // TODO: placeholder for bio
                  bio={profile.bio || "no bio :("}
                  roles={profile.roles}
                  skills={profile.skills}
                />
              </TabPanel>

              <TabPanel>
                {/* FIXME: add */}
                <CurrentProjects currentProjects={[]} />
                {/* <CurrentProjects currentProjects={profile.currentProjects} /> */}
              </TabPanel>

              <TabPanel>
                {/* FIXME: add */}
                <ProjectHistory projectHistory={[]} />
                {/* <ProjectHistory projectHistory={profile.projectHistory} /> */}
              </TabPanel>

              <TabPanel>
                {/* FIXME: add */}
                <OpenApplications openApplications={[]} />
                {/* <OpenApplications openApplications={profile.openApplications} /> */}
              </TabPanel>
            </TabPanels>
          </Tabs>
        </Flex>
      </Flex>
    </PageContainer>
  )
}
