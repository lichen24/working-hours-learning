import { ChevronRightIcon } from "@chakra-ui/icons"
import { Button, Flex, Heading, Image, Text } from "@chakra-ui/react"
import { Link } from "@tanstack/react-router"
import { useEffect, useState } from "react"
import defaultProfileBg from "../../assets/default-profile-bg.png"
import { PageContainer } from "../../components/page-container"
import { Route } from "../../routes/_auth/profile.$profileId/edit"
import { Information } from "./components/information"

export const EditProfile = () => {
  const profile = Route.useLoaderData()
  const name = `${profile.firstName} ${profile.lastName}`
  const [profileData, setProfileData] = useState(profile)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  const handleSubmit = () => {
    // Handle form submission
    // Id name is the same as the text on the page
    profileData.firstName = (
      document.getElementById("First Name") as HTMLInputElement
    ).value
    profileData.lastName = (
      document.getElementById("Last Name") as HTMLInputElement
    ).value
    profileData.email = (
      document.getElementById("Email") as HTMLInputElement
    ).value
    if (profileData.studentProfile) {
      profileData.studentProfile.competenceTrack = (
        document.getElementById("Class Name") as HTMLInputElement
      ).value
      profileData.studentProfile.hasGraduated = (
        document.getElementById("Graduated") as HTMLInputElement
      ).checked
    }
    profileData.bio = (
      document.getElementById("About Me") as HTMLInputElement
    ).value
    profileData.isAvailable = (
      document.getElementById("Available For a New Project") as HTMLInputElement
    ).checked

    setProfileData(profileData)
    console.log("Submitted: ", profileData)
  }

  return (
    <PageContainer>
      <Flex align={"center"} w={"80%"} mt={"20px"}>
        <Link
          to={"/profile/$profileId"}
          params={{ profileId: profile.id }}
          style={{ paddingRight: "10px", color: "#8385A4" }}
        >
          Profile
        </Link>

        <ChevronRightIcon boxSize={4} />

        <Text pl={"10px"}>Edit Profile</Text>
      </Flex>

      <Flex
        w={{ sm: "100%", md: "80%" }}
        border={"1px solid #E9ECEF"}
        minH={"80vh"}
        direction={"column"}
        alignItems={"center"}
        mt={"20px"}
        position="relative"
      >
        <Flex minH={"150px"} maxH={"250px"} position={"relative"}>
          <Image src={defaultProfileBg} alt={name} />

          {/* Change profile background - for later versions */}
          {/* <IconButton
            aria-label="Change profile background"
            icon={<EditIcon />}
            position={"absolute"}
            right={"10px"}
            bottom={"5px"}
            mt={"100px"}
            variant={"white"}
          /> */}
        </Flex>

        {/* Profile img, name, and other info */}
        <Flex
          w={{ sm: "90%", md: "85%" }}
          top={{ sm: "-50px", md: "-75px" }}
          position={"relative"}
          align={"center"}
        >
          <Flex flexShrink={0} position={"relative"}>
            <Image
              src={profile.profileImage}
              bg={"white"}
              borderRadius={"full"}
              border={"4px solid"}
              borderColor={"firma.whiteBg"}
              alt={name + " profile picture"}
              h={{ sm: "100px", md: "150px" }}
            />

            {/* Change profile picture - for later versions */}
            {/* <IconButton
              aria-label="Change profile picture"
              icon={<EditIcon />}
              position={"absolute"}
              right={0}
              bottom={0}
              mt={"100px"}
              variant={"white"}
            /> */}
          </Flex>

          <Flex direction={"column"} ml={"20px"} h={"90px"} w={"full"}>
            {/* Make sure the white text is visible */}
            <Flex>
              <Heading
                color={"white"}
                bg={"rgb(0,0,0,0.5)"}
                boxShadow={"0px 0px 4px 4px rgba(0,0,0,0.5)"}
                size={"lg"}
              >
                {name}
              </Heading>
            </Flex>
          </Flex>
        </Flex>

        <form
          onSubmit={(e) => {
            e.preventDefault()
            handleSubmit()
          }}
        >
          <Information profile={profile} />

          <Flex justifyContent={"center"} gap={"10px"} mb={"10px"}>
            <Link to={"/profile/$profileId"} params={{ profileId: profile.id }}>
              <Button type={"reset"} variant={"white"} w={"100px"}>
                Cancel
              </Button>
            </Link>

            <Button type={"submit"} w={"100px"}>
              Save
            </Button>
          </Flex>
        </form>
      </Flex>
    </PageContainer>
  )
}
