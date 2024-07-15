import { Box, Heading, Text, Image, Link, Divider } from "@chakra-ui/react";
import discord from '../../../../assets/discord.png'
import outlook from '../../../../assets/outlook.png'

export default function OthersMedia() {
    return (
        <Box style={{ background: '#FFF', border: '0', borderRadius: '3px', boxShadow: '0 0 1px 0 rgba(0,0,0,0.5),0 1px 10px 0 rgba(0,0,0,0.15)', margin: '1px', maxWidth: '540px', minWidth: '326px', padding: '0', width: '99.375%', }}>
            <Text ml={4} my={3} size="md" >Others</Text>
            <Divider mb={4} color='gray.300' />
            <Box alignItems="center" m={4} fontSize='15px' >
                <Image
                    width="15%"
                    height="15%"
                    objectFit="cover"
                    src={outlook}
                    mb={2}
                />
                <Heading fontSize='20px'>Outlook Group: theFIRMA members</Heading>
                <Text color='firma.shade' mt={3}>Through this group, each theFIRMA member will receive information about events and important notifications. You will be added to the group when you join theFIRMA. If not, ask the Student CEO/VP for more information. Generally, only TUAS personnel, the Student CEO and the rest of theFIRMA management team take care of the communication on this channel. </Text>
            </Box>
            <Divider mb={4} color='gray.300' />

            <Box alignItems="center" m={4} fontSize='15px'>
                <Image
                    width="15%"
                    height="15%"
                    objectFit="cover"
                    src={discord}
                    mb={2}
                />
                <Heading fontSize='20px'>Discord Channel</Heading>
                <Text color='firma.shade' mt={3}>Please contact the current Communications Manager in order to get an invite to the channel! This is more of an unofficial channel where you can ask for help on your project, ask someone to make coffee at the office or look for some company to play your favourite games with.</Text>
            </Box>
        </Box>
    )
}