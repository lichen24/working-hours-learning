import PageContainer from "../../components/PageContainer"
import { useEffect } from "react"
import {
  Heading,
  Image,
  Flex,
  Text,
  Icon,
  Tab,
  TabList,
  Tabs,
  TabPanels,
  TabPanel,
} from "@chakra-ui/react"
import { Biography } from "./components/Biography"
import { ProjectHistory } from "./components/ProjectHistory"
import { OpenApplications } from "./components/OpenApplications"
import { CurrentProjects } from "./components/CurrentProjects"
import defaultProfileBg from "../../assets/defaultProfileBg.png"
import profileAvatar from "../../assets/profileAvatar.png"

import { Route } from "../../routes/profile.$profileId/index"

export default function Profile() {
  // routes/profile.$profileId.tsx
  const profile = Route.useLoaderData()

  const name = profile.firstName + " " + profile.lastName

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  const IconText = ({ children }: { children: React.ReactNode }) => (
    <Flex align={"center"} gap={2} flexShrink={0} mr={"20px"}>
      {children}
    </Flex>
  )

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
            src={profileAvatar}
            alt={name}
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
                <Text>{profile.class}</Text>
              </IconText>
              <IconText>
                <Icon />
                <Text>{profile.graduated ? "Yes" : "No"}</Text>
              </IconText>
              <IconText>
                <Icon />
                <Text>{profile.available ? "Yes" : "No"}</Text>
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
                  aboutMe={profile.aboutMe}
                  interestedRoles={profile.interestedRoles}
                  notInterestedRoles={profile.notInterestedRoles}
                  skills={profile.skills}
                  skillsToLearn={profile.skillsToLearn}
                  profileId={String(profile.id)}
                />
              </TabPanel>
              <TabPanel>
                <CurrentProjects currentProjects={profile.currentProjects} />
              </TabPanel>
              <TabPanel>
                <ProjectHistory projectHistory={profile.projectHistory} />
              </TabPanel>
              <TabPanel>
                <OpenApplications openApplications={profile.openApplications} />
              </TabPanel>
            </TabPanels>
          </Tabs>
        </Flex>
      </Flex>
    </PageContainer>
  )
}
