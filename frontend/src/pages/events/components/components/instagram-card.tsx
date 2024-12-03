import { Box, Text, Divider } from "@chakra-ui/react";

export const InstagramCard = () => {
  return (
    <Box
    background= "#FFF"
    width="100px"
    maxWidth="480px"
    minWidth="326px"
    margin="auto"
    boxShadow="0 0 1px 0 rgba(0,0,0,0.5), 0 1px 10px 0 rgba(0,0,0,0.15)"
    borderRadius="8px"
      
    >
      <Text ml={4} my={3} size="md">
        Instagram Feeds
      </Text>
      <Divider mb={4} color="gray.300" />
      <iframe
        src="https://www.instagram.com/p/DC1CrTPNDI1/embed"
        width="100%"
        height="600px"
        frameBorder="0"
        scrolling="no"
        allowTransparency
        style={{
          border: "none",
          overflow: "hidden",
          borderRadius: "8px",
        }}
      ></iframe>
    </Box>
  );
};
