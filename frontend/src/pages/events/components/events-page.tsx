import { Card } from "./card"
import { useState } from "react"
import {
  Box,
  Text,
  Tabs,
  TabList,
  TabPanels,
  Tab,
  TabPanel,
  Flex,
} from "@chakra-ui/react"

export const EventsPage = () => {
  const [isOpen, setIsOpen] = useState(false)

  function handleOpenClick() {
    setIsOpen(true)
  }
  function handleCloseClick() {
    setIsOpen(false)
  }

  return (
    <Box p={5} width="100%" bgColor="gray.100">
      <Tabs>
        <TabList mb={4}>
          <Tab
            _selected={{
              color: "firma.main",
              borderBottom: "2px solid",
              borderColor: "firma.main",
            }}
            fontWeight="600"
          >
            <Text>Upcoming Events</Text>
          </Tab>
          <Tab
            _selected={{
              color: "firma.main",
              borderBottom: "2px solid",
              borderColor: "firma.main",
            }}
            fontWeight="600"
          >
            Past Events
          </Tab>
        </TabList>

        {/* Remove minWidth, set width to 100%, and use Flex properties for responsiveness */}
        <TabPanels width="100%">
          <TabPanel>
            <Flex wrap="wrap" justify="center">
              <Card />
              <Card />
              <Card />
              {isOpen && (
                <>
                  <Card />
                  <Card />
                  <Card />
                </>
              )}
            </Flex>
            <Box width="100%" mt="15px">
              <Text
                fontWeight="600"
                color="firma.main"
                cursor="pointer"
                textAlign="right" // Align text to the right
                onClick={isOpen ? handleCloseClick : handleOpenClick}
              >
                {isOpen ? "View less..." : "View more..."}
              </Text>
            </Box>
          </TabPanel>

          <TabPanel>
            <Text>Hello</Text>
          </TabPanel>
        </TabPanels>
      </Tabs>
    </Box>
  )
}
