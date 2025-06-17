import { StaffRole } from "@/types/staff/enums"
import { Staff, StaffProfile } from "@/types/staff/response"
import {
  Flex,
  Tab,
  TabList,
  TabPanel,
  TabPanels,
  Tabs,
  Text,
} from "@chakra-ui/react"
import { useState } from "react"
import { StaffCard } from "./staff-card"

interface Props {
  staff: Staff
  nameSearchValue: string
}

export const StaffContainer = ({ staff, nameSearchValue }: Props) => {
  if (!staff) {
    return <Text>No staff found</Text>
  }

  function filterByName<T extends StaffRole>(
    profiles: Staff[T]
  ): StaffProfile[] {
    const q = nameSearchValue.toLowerCase().trim()

    return profiles
      .map((entry) => entry.user)
      .filter((user) => user !== null)
      .filter((user) => {
        const fullName = `${user.lastName} ${user.firstName}`.toLowerCase()
        return fullName.includes(q)
      })
  }
  const [activeTabIndex, setActiveTabIndex] = useState(0)
  const renderCountBadge = (index: number, filteredList: StaffProfile[]) => {
    return nameSearchValue === "" ? (
      <Flex></Flex>
    ) : (
      <Flex
        bg={activeTabIndex == index ? "firma.main" : ""}
        borderRadius={"100%"}
        borderColor={"black"}
        borderWidth={activeTabIndex == index ? "0px" : "1px"}
        textColor={activeTabIndex == index ? "white" : "black"}
        display={"flex"}
        justifyContent={"center"}
        fontSize={"12"}
        align={"center"}
        mt={"3px"}
        ml={"5px"}
        w={"20px"}
        h={"20px"}
      >
        {filteredList.length}
      </Flex>
    )
  }

  return (
    <Flex
      border={"1px"}
      borderColor={"#CCCCCC"}
      boxShadow={"sm"}
      alignItems="center"
      w="100%"
    >
      <Tabs w={"100%"} onChange={(index) => setActiveTabIndex(index)}>
        <TabList lineHeight={"40px"}>
          <Tab>
            The FIRMA Teachers{" "}
            {renderCountBadge(0, filterByName(staff.TEACHER))}
          </Tab>
          <Tab>
            Project Managers {renderCountBadge(1, filterByName(staff.PM))}
          </Tab>
          <Tab>
            Developers {renderCountBadge(2, filterByName(staff.DEVELOPER))}
          </Tab>
          <Tab>
            Designers {renderCountBadge(3, filterByName(staff.DESIGNER))}
          </Tab>
          <Tab>Mentors {renderCountBadge(4, filterByName(staff.MENTOR))}</Tab>
          <Tab>QA {renderCountBadge(5, filterByName(staff.QA))}</Tab>
          <Tab>Some {renderCountBadge(6, filterByName(staff.SOME))}</Tab>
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
