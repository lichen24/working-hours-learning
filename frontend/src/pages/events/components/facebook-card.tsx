import { Box, Text } from "@chakra-ui/react"

export const FacebookCard = () => {
  return (
    <Box
      background="#FFF"
      width="100px"
      maxWidth="480px"
      minWidth="326px"
      margin="auto"
      boxShadow="0 0 1px 0 rgba(0,0,0,0.5), 0 1px 10px 0 rgba(0,0,0,0.15)"
      borderRadius="3px"
    >
      <Text ml={4} my={3} size="md">
        Facebook Feeds
      </Text>

      <iframe
        src="https://www.facebook.com/plugins/page.php?href=https%3A%2F%2Fwww.facebook.com%2Fthefirmatuas&tabs=timeline&width=340&height=600&small_header=true&adapt_container_width=true&hide_cover=true&show_facepile=true&appId"
        title="Facebook Post"
        width="100%"
        height="616px"
        allowFullScreen={true}
        allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
        style={{
          border: "none",
          overflow: "hidden",
          borderRadius: "8px",
        }}
      />
    </Box>
  )
}
