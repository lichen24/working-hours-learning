import {  
    Flex,  
    Tabs, 
    TabList, 
    TabPanels, 
    Tab, 
    TabPanel,
    TabIndicator} from "@chakra-ui/react"
import React, { useState, useEffect } from 'react';

export const StaffContainer = () => {
    const [fontSize, setFontSize] = useState(16);

    useEffect(() => {
        const handleResize = () => {
        const width = window.innerWidth; 
        let newFontSize = 14
        if (width < 768){
            newFontSize = 9
        } else {
            newFontSize = 16
        }
        setFontSize(newFontSize);
        };

        window.addEventListener('resize', handleResize);
        handleResize();
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    return(
        <Flex 
        mt="20px"
        mb="20px"
        w="80%"
        position="relative"
        direction="column"
        top = '-7em'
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
                    <Tab fontSize={`${fontSize}px`}>theFIRMA Teachers</Tab>
                    <Tab fontSize={`${fontSize}px`}>Project Managers</Tab>
                    <Tab fontSize={`${fontSize}px`}>Developers</Tab>
                    <Tab fontSize={`${fontSize}px`}>Designers</Tab>
                    <Tab fontSize={`${fontSize}px`}>Mentor</Tab>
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

