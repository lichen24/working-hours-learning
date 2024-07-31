import { Box, Text, Heading } from "@chakra-ui/react"
import { PageContainer } from "../../components/page-container"
import { ImageCarousel } from "./components/image-carousel"
import { Links } from "./components/links"
import desk from "../../assets/desk.png"
import people from "../../assets/people.png"
import clock from "../../assets/mobile-clock.png"

export const HomePage = () => {
  return (
    <PageContainer>
      <ImageCarousel />
      <Box
        flexDirection="column"
        justifyContent="center"
        minHeight="100vh"
        color="black"
        width="100%"
        p={8}
        bgPosition="center"
      >
        <Box
          display="flex"
          flexDirection={{ base: "column", md: "row" }}
          justifyContent="space-between"
          alignItems="center"
          ml={{ base: "1em", md: "6em" }}
          mt={4}
        >
          <Heading fontSize="50px">
            Find Your Activity & <br /> Make More
          </Heading>
          <Text fontSize="17px" my={6} color="firma.shade" maxW="md">
            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Iure vel
            commodi reprehenderit nobis? Qui inventore alias labore sunt
            odio.Lorem ipsum, dolor sit amet consectetur adipisicing elit. Iure
            vel commodi reprehenderit nobis? Qui inventore alias labore sunt
            odio.
          </Text>
        </Box>
        <Box
          display="flex"
          flexWrap="wrap"
          justifyContent="space-between"
          width="100%"
          mt={12}
        >
          <Box width={{ base: "100%", md: "30%" }} mb={{ base: 4, md: 0 }}>
            <Links
              id="myproject"
              src={desk}
              text="My Projects"
              href="/projects"
            />
          </Box>
          <Box width={{ base: "100%", md: "30%" }} mb={{ base: 4, md: 0 }}>
            <Links
              id="varausapp"
              src={people}
              text="Varaus App"
              href="/projects"
            />
          </Box>
          <Box width={{ base: "100%", md: "30%" }} mb={{ base: 4, md: 0 }}>
            <Links
              id="workinghourapp"
              src={clock}
              text="Working Hour App"
              href="/workingHours"
            />
          </Box>
        </Box>
      </Box>
    </PageContainer>
  )
}
