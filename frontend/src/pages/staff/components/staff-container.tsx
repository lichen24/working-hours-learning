import {
  Flex,
  Tab,
  TabList,
  TabPanel,
  TabPanels,
  Tabs,
  Text,
  useTabsContext,
} from "@chakra-ui/react"
import { Staff, StaffProfile } from "../../../types/staff"
import { StaffCard } from "./staff-card"
import { useState } from "react"

interface Props {
  staff: Staff
  nameSearchValue: string
}

export const StaffContainer = ({ staff, nameSearchValue }: Props) => {
  if (!staff) {
    return <Text>No staff found</Text>
  }

  const filterByName = (profiles: StaffProfile[]) => {
    return profiles.filter((profiles) =>
      `${profiles.lastName} ${profiles.firstName}`
        .toLowerCase()
        .includes(nameSearchValue.toLowerCase())
    )
  }
  const [activeTabIndex, setActiveTabIndex] = useState(0)

  return (
    <Flex border={"1px"} borderColor={"#CCCCCC"} boxShadow={"sm"}>
      <Tabs w={"100%"} onChange={(index) => setActiveTabIndex(index)}>
        <TabList lineHeight={"40px"}>
          <Tab>
            The FIRMA Teachers{" "}
            {nameSearchValue === "" ? (
              <Flex></Flex>
            ) : (
              <Flex
                bg={activeTabIndex == 0 ? "firma.main" : ""}
                borderRadius={"100%"}
                borderColor={"black"}
                borderWidth={activeTabIndex == 0 ? "0px" : "1px"}
                textColor={"black"}
                textIndent={"5px"}
                textAlign={"center"}
                fontSize={"12"}
                align={"center"}
                mt={"3px"}
                ml={"5px"}
                pl={"1px"}
                w={"20px"}
                h={"20px"}
              >
                {filterByName(staff.TEACHER).length}
              </Flex>
            )}
          </Tab>
          <Tab>Project Managers</Tab>
          <Tab>Developers</Tab>
          <Tab>Designers</Tab>
          <Tab>Mentors</Tab>
          <Tab>QA</Tab>
          <Tab>Some</Tab>
        </TabList>

        <TabPanels>
          <TabPanel>
            {filterByName(staff.TEACHER).length === 0 ? (
              <Text>No teachers found</Text>
            ) : (
              filterByName(staff.TEACHER).map((profile, index) => (
                <StaffCard
                  key={profile.id + "teacher" + index}
                  profile={profile}
                />
              ))
            )}
          </TabPanel>

          <TabPanel>
            {filterByName(staff.PM).length === 0 ? (
              <Text>No project managers found</Text>
            ) : (
              filterByName(staff.PM).map((profile, index) => (
                <StaffCard key={profile.id + "pm" + index} profile={profile} />
              ))
            )}
          </TabPanel>

          <TabPanel>
            {filterByName(staff.DEVELOPER).length === 0 ? (
              <Text>No developers found</Text>
            ) : (
              filterByName(staff.DEVELOPER).map((profile, index) => (
                <StaffCard key={profile.id + "dev" + index} profile={profile} />
              ))
            )}
          </TabPanel>

          <TabPanel>
            {filterByName(staff.DESIGNER).length === 0 ? (
              <Text>No designers found</Text>
            ) : (
              filterByName(staff.DESIGNER).map((profile, index) => (
                <StaffCard
                  key={profile.id + "designer" + index}
                  profile={profile}
                />
              ))
            )}
          </TabPanel>

          <TabPanel>
            {filterByName(staff.MENTOR).length === 0 ? (
              <Text>No mentors found</Text>
            ) : (
              filterByName(staff.MENTOR).map((profile, index) => (
                <StaffCard
                  key={profile.id + "mentor" + index}
                  profile={profile}
                />
              ))
            )}
          </TabPanel>

          <TabPanel>
            {filterByName(staff.QA).length === 0 ? (
              <Text>No QA found</Text>
            ) : (
              filterByName(staff.QA).map((profile, index) => (
                <StaffCard key={profile.id + "qa" + index} profile={profile} />
              ))
            )}
          </TabPanel>

          <TabPanel>
            {filterByName(staff.SOME).length === 0 ? (
              <Text>No some found</Text>
            ) : (
              filterByName(staff.SOME).map((profile) => (
                <StaffCard key={profile.id + "some"} profile={profile} />
              ))
            )}
          </TabPanel>
        </TabPanels>
      </Tabs>
    </Flex>
  )
}
