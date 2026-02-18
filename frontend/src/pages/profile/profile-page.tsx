import { Route } from "@/routes/_auth/profile.$profileId"
import {
  Flex,
  Heading,
  Image,
  Tab,
  TabList,
  TabPanel,
  TabPanels,
  Tabs,
  Text,
  Tooltip,
  Wrap,
  WrapItem,
} from "@chakra-ui/react"
import { useLocation } from "@tanstack/react-router"
import { useEffect, useState } from "react"
import {
  BsBook,
  BsEnvelope,
  BsEye,
  BsMortarboard,
  BsPerson,
} from "react-icons/bs"
import defaultProfileBg from "../../assets/default-profile-bg.png"
import { PageContainer } from "../../components/page-container"
import { Biography } from "./components/biography"
import { CurrentProjects } from "./components/current-projects"
import { OpenApplications } from "./components/open-applications"
import { ProjectHistory } from "./components/project-history"

interface IconTextProps {
  text: string
  icon: React.ElementType
  label: string
}

const IconText = ({ text, icon: IconComponent, label }: IconTextProps) => {
  return (
    <Flex align={"center"} gap={2} flexShrink={0} mr={"20px"}>
      <IconComponent />
      <Wrap>
        <WrapItem>
          <Tooltip label={label} hasArrow arrowSize={15}>
            <Text>{text}</Text>
          </Tooltip>
        </WrapItem>
      </Wrap>
    </Flex>
  )
}

export const Profile = () => {
  const { user, applications } = Route.useLoaderData()
  const [selectedTab, setSelectedTab] = useState(0)
  const location = useLocation()

  useEffect(() => {
    const tabParam = location.search.tab

    if (tabParam === "current") {
      setSelectedTab(3)
    } else {
      setSelectedTab(0)
    }
  }, [location.search])

  const name = `${user.firstName} ${user.lastName}`

  return (
    <PageContainer>
      <Flex
        w={{ sm: "100%", md: "80%" }}
        border={"1px solid #E9ECEF"}
        minH={"80vh"}
        direction={"column"}
        alignItems={"center"}
        mt={"50px"}
        boxShadow={"sm"}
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
            src={user.profileImage}
            bg={"white"}
            borderRadius={"full"}
            border={"4px solid"}
            borderColor={"firma.whiteBg"}
            alt={`${name} profile picture`}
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
              <Flex align={"center"} gap={2} flexShrink={0} mr={"20px"}>
                <BsEnvelope />
                <Text
                  _hover={{
                    color: "firma.text",
                    textDecoration: "underline #6473FF",
                  }}
                >
                  <a href={`mailto:${user.username}`}>{user.username}</a>
                </Text>
              </Flex>

              <IconText
                text={`${user.studentProfile?.studyTrack}${String(user.studentProfile?.enrollmentYear).slice(2)}`}
                icon={BsBook}
                label={"Study track and enrollment year"}
              />

              <IconText
                text={user.studentProfile?.hasGraduated ? "Yes" : "No"}
                icon={BsMortarboard}
                label={"Has graduated?"}
              />

              <IconText
                text={user.studentProfile?.studentId ?? "-"}
                icon={BsPerson}
                label={"Student id"}
              />

              <IconText
                text={user.isAvailable ? "Yes" : "No"}
                icon={BsEye}
                label={"Is available for a new project?"}
              />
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
          <Tabs
            index={selectedTab}
            onChange={(index) => setSelectedTab(index)}
            isLazy
            w={"full"}
          >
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
                Project History
              </Tab>

              {applications.length !== 0 ? (
                <Tab
                  _selected={{
                    color: "firma.main",
                    borderBottom: "2px solid",
                  }}
                >
                  Open Applications
                </Tab>
              ) : (
                " "
              )}

              <Tab
                _selected={{
                  color: "firma.main",
                  borderBottom: "2px solid",
                }}
              >
                Current Projects
              </Tab>
            </TabList>

            <TabPanels>
              <TabPanel>
                <Biography
                  profileId={user.id}
                  bio={user.bio ?? "No bio"}
                  roles={user.roles}
                  skills={user.skills}
                />
              </TabPanel>

              <TabPanel>
                <ProjectHistory />
              </TabPanel>

              {applications.length !== 0 ? (
                <TabPanel
                  _selected={{
                    color: "firma.main",
                    borderBottom: "2px solid",
                  }}
                >
                  <OpenApplications />
                </TabPanel>
              ) : (
                " "
              )}

              <TabPanel>
                <CurrentProjects />
              </TabPanel>
            </TabPanels>
          </Tabs>
        </Flex>
      </Flex>
    </PageContainer>
  )
}
