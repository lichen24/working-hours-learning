import { Box, Grid, Text, SimpleGrid } from "@chakra-ui/react"

export const StudentAvailability = () => {
  const statusBox = [
    {
      label: "Available",
      color: "#CCFFD4",
      textColor: "#2F953F",
      borderColor: "#2F953F",
    },
    {
      label: "Unavailable",
      color: "#F8C7DE",
      textColor: "#A46281",
      borderColor: "#A46281",
    },
  ]
  return (
    <Grid templateColumns="repeat(2, auto)">
      <Box
        position="absolute"
        w="339px"
        h="172px"
        bg="#F8F9FA"
        border="1px solid #EBEDF0"
        top="193px"
        left="1061px"
        borderRadius="8px"
        p="15px"
        ml="5px"
      >
        <Text
          fontStyle="Poppins"
          fontSize="24px"
          color="#8385A4"
          fontWeight="500"
          mb="10px"
          ml="15px"
          lineHeight="36px"
        >
          Available for Projects
        </Text>

        <SimpleGrid columns={2} spacing={1}>
          {statusBox.map((box, index) => (
            <Box
              key={index}
              w="147px"
              h="93px"
              bg={box.color}
              display={"flex"}
              justifyContent="center"
              alignItems="flex-end"
              color={box.textColor}
              border="1px solid"
              borderColor={box.borderColor}
              borderRadius="8px"
              p="10px"
            >
              {/* PLACEHOLDER for dynamic data
              <Text
                position="absolute"
                top="15px"
                left="20px"
                fontSize="24px"
                fontWeight="500"
                color={box.textColor}
                fontStyle="Poppins"
              >
                {box.value}
              </Text>
              */}
              <Text
                fontSize="16px"
                color={box.textColor}
                fontWeight="500"
                fontStyle="Poppins"
              >
                {box.label}
              </Text>
            </Box>
          ))}
        </SimpleGrid>
      </Box>
    </Grid>
  )
}
