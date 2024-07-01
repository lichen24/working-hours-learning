import { Heading } from "@chakra-ui/react"
import { Box, Text, Button } from "@chakra-ui/react"
import PageContainer from "../../components/PageContainer"
import Links from "./components/Links"
import homePage from '../../assets/homePage.png'
import desk from '../../assets/desk.png'
import people from '../../assets/people.png'
import clock from '../../assets/mobile-clock.png'
import { HeroImage } from "../../components/HeroImage"

function HomePage() {
  return (
    <PageContainer>
      {/* <HeroImage img={homePage} /> */}
      <Box
        display="flex"
        flexDirection="column"
        justifyContent="center"
        height="35rem"
        width='100%'
        bgColor='black'
        minWidth='320px'
        p={8}
        bgSize="cover"
        bgPosition="right"
        overflow='hidden'
        bgImage={homePage}
      >
        <Box ml='6em'>
          <Heading fontSize="70px" mb={4} color="white">
            Welcome To Project <br /> Gate!
          </Heading>
          <Text fontSize="17px" mb={6} color="firma.shade" maxW="md">
            This website's goal is to make a common platform for project seekers and project owners.
          </Text>
          <Button
            w="200px"
            h="50px"
            marginLeft="auto"
            marginTop='10px'
            fontSize='16px'
          >
            Learn more
          </Button>
        </Box>
      </Box>
      <Box
        flexDirection="column"
        justifyContent="center"
        height="100vh"
        color="black"
        width='100%'
        p={8}
        bgPosition="center"
      >
        <Box
          display='flex'
          justifyContent='space-between'
          alignItems="center"
          ml="6em"
          mt={4}
        >
          <Heading
            fontSize="50px"
          >Find Your Activity & <br /> Make More
          </Heading>
          <Text fontSize="17px" mb={6} color="firma.shade" maxW="md">
            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Iure vel commodi reprehenderit nobis? Qui inventore alias
            labore sunt odio.Lorem ipsum, dolor sit amet consectetur adipisicing elit. Iure vel commodi reprehenderit
            nobis? Qui inventore alias labore sunt odio.
          </Text>

        </Box>
        <Box
          display="flex"
          flexWrap='wrap'
          justifyContent="space-between"
          width="100%"
          mt={12}
        >
          <Links
            id='myproject'
            src={desk}
            text="My Projects"
          />
          <Links
            id='varausapp'
            src={people}
            text="Varaus App"
          />

          <Links
            id='workinghourapp'
            src={clock}
            text="Working Hour App"

          />
        </Box>
      </Box>
    </PageContainer >
  )
}

export default HomePage



