import type { Staff } from "@/types/staff/response"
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
  const [tabIndex, setTabIndex] = useState(0)
  const normalizedSearchValue = nameSearchValue
    .replace(/_/g, " ")
    .trim()
    .toLowerCase()
  const [firstNameSearch = "", lastNameSearch = ""] = normalizedSearchValue
    .split(/\s+/)
    .filter(Boolean)

  const sortedStaff = {
    data: staff.data.map((type) => ({
      type: type.type,
      users: type.users.filter((user) => {
        const firstName = user.user.firstName.toLowerCase()
        const lastName = user.user.lastName.toLowerCase()

        return (
          firstName.includes(normalizedSearchValue) ||
          lastName.includes(normalizedSearchValue) ||
          (firstName.includes(firstNameSearch) &&
            lastName.includes(lastNameSearch)) ||
          (firstName.includes(lastNameSearch) &&
            lastName.includes(firstNameSearch))
        )
      }),
    })),
  }

  const firstTabWithResults = sortedStaff.data.findIndex(
    (type) => type.users.length > 0
  )

  useEffect(() => {
    if (nameSearchValue !== "") {
      setTabIndex(firstTabWithResults !== -1 ? firstTabWithResults : 0)
    } else {
      setTabIndex(0)
    }
  }, [nameSearchValue, firstTabWithResults])

  return (
    <Flex
      border={"1px"}
      borderColor={"#CCCCCC"}
      boxShadow={"sm"}
      alignItems="center"
      w="100%"
    >
      <Tabs w={"100%"} index={tabIndex} onChange={(e) => setTabIndex(e)}>
        <TabList
          lineHeight={"40px"}
          overflowX={"auto"}
          whiteSpace={"nowrap"}
          w="100%"
        >
          {sortedStaff.data.map((item) => (
            <Tab key={item.type}>
              {item.type}{" "}
              {item.users.length > 0 && nameSearchValue && item.users.length}
            </Tab>
          ))}
        </TabList>
        <TabPanels>
          {sortedStaff.data.map((item) => (
            <TabPanel key={item.type}>
              {item.users.length ? (
                item.users.map((user) => (
                  <StaffCard key={user.user.id} profile={user} />
                ))
              ) : (
                <Text p="1rem">No staff members found with that name.</Text>
              )}
            </TabPanel>
          ))}
        </TabPanels>
      </Tabs>
    </Flex>
  )
}
