import { Heading, Box, Text, Image } from "@chakra-ui/react";

export default function EventCard() {
    return (
        <Box p={5} width={{ base: "100%", md: '30%' }} bgColor='white' m="10px" borderRadius="md" boxShadow="md">
            <Box display="flex" alignItems="center" mb={4}>
                <Image borderRadius="50%" bgColor="gray.200" width="12" height="12" mr={3}></Image>
                <Heading size="md">Bread and Games</Heading>
            </Box>
            <Text mb={4}>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Officiis recusandae maxime repellendus totam
                aliquam repellat iure sapiente voluptatum sed, voluptas quas error quibusdam distinctio quis deleniti
                odio quisquam saepe commodi?
            </Text>
            <Box>
                <Text>Time: 09:20pm</Text>
                <Text>Date: 01/07/2024, Monday</Text>
                <Text>Location: Turku, Finland</Text>
            </Box>
        </Box>
    );
}
