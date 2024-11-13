import { Box, SimpleGrid, Text, Grid } from "@chakra-ui/react"
import { useEffect, useState } from "react"

export const StaffStats = () => {
  const statBoxes = [
    {
      label: "Total Interns",
      color: "#CCEDFF",
      textColor: "#34789E",
      borderColor: "#34789E",
    },
    {
      label: `Open Applications`,
      color: "#CCFFD4",
      textColor: "#2F953F",
      borderColor: "#2F953F",
    },
    {
      label: "Vacancies",
      color: "#FFEECC",
      textColor: "#DE9E21",
      borderColor: "#DE9E21",
    },
    {
      label: "BLANK CARD",
      color: "#6473FF",
      textColor: "#FFFFFF",
      borderColor: "#6473FF",
    },
  ]

  return (
    <Grid templateColumns="repeat(3, auto)">
      <Box
        position="absolute"
        w="664px"
        h="172px"
        bg="#F8F9FA"
        border="1px solid #EBEDF0"
        top="405px"
        left="357px"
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
          lineHeight="36px"
        >
          Current Staff
        </Text>

        <SimpleGrid columns={4} spacing={1}>
          {statBoxes.map((box, index) => (
            <Box
              key={index}
              w="147px"
              h="93px"
              bg={box.color}
              display="flex"
              justifyContent="center"
              alignItems="flex-end"
              padding="10px"
              borderRadius="8px"
              border={`1px solid ${box.borderColor}`}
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
