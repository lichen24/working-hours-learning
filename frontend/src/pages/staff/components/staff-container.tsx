import { Staff } from "@/types/staff/response"
import {
  Flex,
  Tab,
  TabList,
  TabPanel,
  TabPanels,
  Tabs,
  Text,
} from "@chakra-ui/react"
import { useEffect, useState } from "react"
import { StaffCard } from "./staff-card"

interface Props {
  staff: Staff
  nameSearchValue: string
}

export const StaffContainer = ({ staff, nameSearchValue }: Props) => {
  const [sortedStaff, setSortedStaff] = useState<Staff>(staff)

  useEffect(() => {
    const filterByName = () => {
      if (nameSearchValue !== "") {
        const searchValue = nameSearchValue.toLowerCase()

        const sortedData = {
          data: staff.data.map((type) => ({
            type: type.type,
            users: type.users.filter(
              (user) =>
                user.user.firstName.toLowerCase().includes(searchValue) ||
                user.user.lastName.toLowerCase().includes(searchValue)
            ),
          })),
        }

        setSortedStaff(sortedData)
      } else {
        setSortedStaff(staff)
      }
    }
    filterByName()
  }, [nameSearchValue, staff])

  return (
    <Flex
      border={"1px"}
      borderColor={"#CCCCCC"}
      boxShadow={"sm"}
      alignItems="center"
      w="100%"
    >
      <Tabs w={"100%"}>
        <TabList lineHeight={"40px"}>
          {sortedStaff.data.map((item, index) => (
            <Tab key={index}>{item.type}</Tab>
          ))}
        </TabList>
        <TabPanels>
          {sortedStaff.data.map((item, index) => (
            <TabPanel key={index}>
              {item.users.length ? (
                item.users.map((user, index) => (
                  <StaffCard key={index} profile={user} />
                ))
              ) : (
                <Text>No users found for this role </Text>
              )}
            </TabPanel>
          ))}
        </TabPanels>
      </Tabs>
    </Flex>
  )
}
