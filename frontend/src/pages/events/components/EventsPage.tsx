import EventCard from './Card'
import { useState } from 'react'
import { Box, Text, Tabs, TabList, TabPanels, Tab, TabPanel, Flex } from "@chakra-ui/react";

export default function EventsPage() {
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
                <TabList mb={4} >
                    <Tab
                        _selected={{
                            color: 'firma.main',
                            borderBottom: '2px solid',
                            borderColor: 'firma.main',
                        }}
                        fontWeight='600'

                    >
                        <Text>Upcoming Events</Text>
                    </Tab>
                    <Tab
                        _selected={{
                            color: 'firma.main',
                            borderBottom: '2px solid',
                            borderColor: 'firma.main',

                        }}
                        fontWeight='600'
                    >
                        Past Events
                    </Tab>
                </TabList>
                <TabPanels>
                    <TabPanel>
                        <Flex wrap="wrap" justify="space-between">
                            <EventCard />
                            <EventCard />
                            <EventCard />
                            {isOpen &&
                                <>
                                    <EventCard />
                                    <EventCard />
                                    <EventCard />
                                    {/* <EventCard /> */}
                                </>
                            }
                        </Flex>
                        <Flex justifyContent="flex-end" mt="15px">
                            <Text
                                fontWeight="600"
                                mr="20px"
                                color="firma.main"
                                cursor="pointer"
                                onClick={isOpen ? handleCloseClick : handleOpenClick}
                            >
                                {isOpen ? 'View less...' : 'View more...'}
                            </Text>
                        </Flex>
                    </TabPanel>
                    <TabPanel>
                        <Text>Hello</Text>
                    </TabPanel>

                </TabPanels>
            </Tabs>


        </Box>
    );
}
