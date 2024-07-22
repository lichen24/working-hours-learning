import {
  Flex,
  Tabs,
  TabList,
  TabPanels,
  Tab,
  TabPanel,
  TabIndicator,
} from "@chakra-ui/react"
import { StaffProfileWithRole } from "../../../types/StaffProps"
import { StaffCard } from "./StaffCard"

export const StaffContainer = ({
  staff,
  activeIndexTab,
  setActiveIndexTab,
  hasSearched,
}: {
  staff: StaffProfileWithRole
  activeIndexTab: number
  setActiveIndexTab: (index: number) => void
  hasSearched: boolean
}) => {
  const categories = [
    { label: "theFIRMA Teachers", role: "teachers" },
    { label: "Project Managers", role: "projectManager" },
    { label: "Developers", role: "developers" },
    { label: "Designers", role: "designers" },
    { label: "Mentors", role: "mentors" },
  ]

  //An array that just includes only tabs with staff members
  const filteredCategories = categories.filter(
    ({ role }) => staff[role as keyof StaffProfileWithRole]?.length > 0
  )

  return (
    <Flex
      mt="20px"
      mb="20px"
      w={{ sm: "80%", md: "80%" }}
      position="relative"
      direction="column"
      top="-120px"
      border="1px"
      borderColor={"#CCCCCC"}
    >
      <Tabs
        position="relative"
        variant="unstyled"
        index={activeIndexTab}
        onChange={setActiveIndexTab}
      >
        <TabList mt="10px" borderBottom="1px" borderColor="#CCCCCC">
          {filteredCategories.map(({ label, role }, index) => (
            <Tab
              key={label}
              fontSize={{ sm: "9px", md: "16px" }}
              fontWeight="500"
              _selected={{ color: "firma.main" }}
              pb="15px"
            >
              {label}
              {hasSearched && (
                <Flex
                  borderRadius="100%"
                  borderColor="black"
                  borderWidth={activeIndexTab === index ? "0px" : "1px"}
                  bg={activeIndexTab === index ? "firma.main" : ""}
                  color={activeIndexTab === index ? "white" : "black"}
                  w="22px"
                  h="22px"
                  justifyContent="center"
                  textAlign="center"
                  paddingTop="2px"
                  marginLeft="5px"
                  fontSize="11px"
                >
                  {staff[role as keyof StaffProfileWithRole].length}
                </Flex>
              )}
            </Tab>
          ))}
        </TabList>
        <TabIndicator
          mt="-1.5px"
          h="1px"
          bg="firma.main"
          borderRadius="1px"
          tabIndex={activeIndexTab}
        />
        <TabPanels color="black">
          {filteredCategories.map(({ role }, index) => (
            <TabPanel
              key={index}
              paddingLeft="10px"
              paddingRight="10px"
              paddingTop="20px"
            >
              <Flex
                flexWrap="wrap"
                margin="0px"
                display="flex"
                justifyContent="center"
              >
                {staff[role as keyof StaffProfileWithRole].map(
                  (filteredStaff) => (
                    <StaffCard key={filteredStaff.id} staff={filteredStaff} />
                  )
                )}
              </Flex>
            </TabPanel>
          ))}
        </TabPanels>
      </Tabs>
    </Flex>
  )
}
