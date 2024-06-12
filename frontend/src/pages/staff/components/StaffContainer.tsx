import {  
    Flex,  
    Tabs, 
    TabList, 
    TabPanels, 
    Tab, 
    TabPanel,
    TabIndicator,} from "@chakra-ui/react"
import { useState, useEffect } from 'react';
import { StaffProfileWithRole } from "../../../types/StaffProps";
import { StaffCard } from "./StaffCard";

export const StaffContainer = (
    {staff}:{staff: StaffProfileWithRole}
) => {
    const [fontSize, setFontSize] = useState(16);

    useEffect(() => {
        const handleResize = () => {
        const width = window.innerWidth; 
        let newFontSize = 16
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

    const categories = [
        { label: "theFIRMA Teachers", role: "teachers" },
        { label: "Project Managers", role: "projectManager" },
        { label: "Developers", role: "developers" },
        { label: "Designers", role: "designers" },
        { label: "Mentors", role: "mentors" }
    ];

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
                    {categories.map(({ label }) => ( 
                        <Tab key={label} fontSize={`${fontSize}px`} _selected={{ color: 'firma.main' }}>
                            {label}
                        </Tab>
                    ))}
                </TabList>
                <TabIndicator mt='-1.5px' height='1px' bg='firma.main' borderRadius='1px' />
                <TabPanels color='black'>
                    {categories.map(({role}, index) => (
                        <TabPanel 
                            key={index} 
                            paddingLeft={`10px`} 
                            paddingRight={`10px`} 
                            paddingTop={'20px'}
                            >
                            <Flex flexWrap='wrap' margin={'0px'} display={'flex'} justifyContent={'center'}>
                                {staff[role as keyof StaffProfileWithRole].map((filteredStaff) => (
                                    <StaffCard key={filteredStaff.id} staff={filteredStaff} />
                                ))}
                            </Flex>

                        </TabPanel>
                    ))}
                </TabPanels>
            </Tabs>
        </Flex>
        
    )
        
}

