import {  
    Flex,  
    Tabs, 
    TabList, 
    TabPanels, 
    Tab, 
    TabPanel,
    TabIndicator,} from "@chakra-ui/react"
import { useState, useEffect } from 'react';
import { StaffProps } from "../../../types/StaffProps";
import { StaffCard } from "./StaffCard";

export const StaffContainer = (
    {staff}:{staff: StaffProps[]}
) => {
    const [fontSize, setFontSize] = useState(16);
    const [paddingLeft, setPaddingLeft] = useState(50);

    useEffect(() => {
        const handleResize = () => {
        const width = window.innerWidth; 
        let newPadding = 50
        let newFontSize = 16
        if (width < 768){
            newFontSize = 9
            newPadding = 15
        } else {
            newFontSize = 16
            newPadding = 50
        }
        setFontSize(newFontSize);
        setPaddingLeft(newPadding);
        };

        window.addEventListener('resize', handleResize);
        handleResize();
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const categories = ["theFIRMA Teachers", "Project Managers", "Developers", "Designers", "Mentors"];

    return(
        <Flex 
        mt="20px"
        mb="20px"
        w={{ sm: "90%", md: "85%" }}
        position="relative"
        direction="column"
        top = '-7em'
        border= '1px'
        borderColor={'#CCCCCC'}>
            <Tabs position='relative' variant='unstyled'>
                <TabList mt='10px' borderBottom='1px' borderColor='#CCCCCC'>
                    {categories.map((category) => ( 
                        <Tab key={category} fontSize={`${fontSize}px`} _selected={{ color: 'firma.main' }}>
                            {category}
                        </Tab>
                    ))}
                </TabList>
                <TabIndicator mt='-1.5px' height='1px' bg='firma.main' borderRadius='1px' />
                <TabPanels color='black'>
                    {categories.map((category, index) => (
                        <TabPanel key={index} paddingLeft={`${paddingLeft}px`} paddingTop={'20px'}>
                            <Flex flexWrap='wrap'>
                                {staff
                                    .filter((member) => member.role === category)
                                    .map((filteredStaff) => (
                                        <StaffCard key={filteredStaff.id} staff={filteredStaff} />
                                    ))
                                }
                            </Flex>
                        </TabPanel>
                    ))}
                </TabPanels>
            </Tabs>
        </Flex>
        
    )
        
}

