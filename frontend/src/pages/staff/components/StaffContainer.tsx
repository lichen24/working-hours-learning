import {  
    Flex,  
    Tabs, 
    TabList, 
    TabPanels, 
    Tab, 
    TabPanel,
    TabIndicator} from "@chakra-ui/react"

export const StaffContainer = () => {
    return(
        <Flex 
        mt="20px"
        mb="20px"
        w="80%"
        position="relative"
        direction="column"
        top = '-120px'
        border= '1px'
        borderColor={'#CCCCCC'}>
            <Tabs 
            color = "firma.main" 
            colorScheme='firma.main'
            position='relative'
            alignContent='center'
            variant='unstyled'
            >
                <TabList mt='10px' borderBottom='1px' borderColor='#CCCCCC'>
                    <Tab fontSize="14px">theFIRMA Teachers</Tab>
                    <Tab fontSize="14px">Project Managers</Tab>
                    <Tab fontSize="14px">Developers</Tab>
                    <Tab fontSize="14px">Designers</Tab>
                    <Tab fontSize="14px">Mentor</Tab>
                </TabList>
                <TabIndicator 
                position='absolute'
                mt='-1.5px' 
                height='1px' 
                bg='firma.main' 
                borderRadius='1px'
            
                />
                <TabPanels color='black'>
                    <TabPanel>
                        <p>one!</p>
                    </TabPanel>
                    <TabPanel>
                        <p>two!</p>
                    </TabPanel>
                    <TabPanel>
                        <p>three!</p>
                    </TabPanel>
                    <TabPanel>
                        <p>three!</p>
                    </TabPanel>
                    <TabPanel>
                        <p>three!</p>
                    </TabPanel>
                </TabPanels>
            </Tabs>
        </Flex>
        
    )
        
}

