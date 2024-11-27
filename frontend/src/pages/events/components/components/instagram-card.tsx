import { Box, Text } from "@chakra-ui/react";

export const InstagramCard = () => {
  return (
    <Box
      bg= "#FFF"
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

export const FacebookCard = () => {
  return (
    
    <Box
      background= "#FFF"
      width="100px"
      maxWidth="480px"
      minWidth="326px"
      margin="auto"
      boxShadow="0 0 1px 0 rgba(0,0,0,0.5), 0 1px 10px 0 rgba(0,0,0,0.15)"
      border="1px solid #E2E8F0"
      borderRadius="8px"
    >
      <Text ml={4} my={3} size="md">
        Facebook Feeds
      </Text>
      <iframe
        src="https://www.facebook.com/plugins/post.php?href=https%3A%2F%2Fwww.facebook.com%2Fthefirmatuas%2Fposts%2Fpfbid0269cM9pmWKQda6FVgo174MWbcDquPZRidL2PmbCDchMgb5Fgf3puTBX51GXpHoFXxl&show_text=true&width=100%"
        width="100%"
        height="600px"
        scrolling="no"
        frameBorder="0"
        allowFullScreen={true}
        allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
        title="Facebook Post"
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
