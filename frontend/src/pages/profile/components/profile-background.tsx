import { Flex, Heading, Image, Switch, Text } from "@chakra-ui/react"
import defaultProfileBg from "../../../assets/default-profile-bg.png"
import { Profile } from "../../../types/profile"

interface Props {
  profile: Profile
}

// Profile background picture, profile picture, name and available switch
export const ProfileBackground = ({ profile }: Props) => {
  const name = `${profile.firstName} ${profile.lastName}`

  return (
    <Flex direction={"column"} position={"relative"}>
      <Flex h={"200px"}>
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
        w={{ sm: "100%", md: "85%" }}
        align={"center"}
        pos={"absolute"}
        left={"5%"}
        top={"62%"}
      >
        <Flex flexShrink={0}>
          <Image
            src={profile.profileImage}
            bg={"white"}
            borderRadius={"full"}
            border={"4px solid"}
            borderColor={"firma.whiteBg"}
            alt={name + " profile picture"}
            h={"150px"}
          />

          {/*Change profile picture - for later versions */}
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

        <Flex direction={"column"} ml={"20px"} h={"100%"} w={"full"}>
          {/* Make sure the white text is visible */}
          <Flex justifyContent={"left"} alignItems={"start"}>
            <Heading
              color={"white"}
              bg={"rgb(0,0,0,0.5)"}
              boxShadow={"0px 0px 4px 4px rgba(0,0,0,0.5)"}
              size={"lg"}
            >
              {name}
            </Heading>
          </Flex>
          {/* <Flex
            w={"100%"}
            justifyContent="left"
            alignItems={"top"}
            pt={"2%"}
            h={"50%"}
            gap={2}
            py={"18px"}
          >
            <Text>Available for a new project:</Text>

            <Switch
              size="md"
              value={profile.isAvailable.toString()}
              id="Available"
              defaultChecked={profile.isAvailable}
            />
          </Flex> */}
        </Flex>
      </Flex>
    </Flex>
  )
}
