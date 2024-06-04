import {
  Flex,
  Input,
  Text,
  Icon,
  InputGroup,
  InputLeftElement,
  Textarea,
  Checkbox,
  Heading,
} from "@chakra-ui/react"

import { ProfileProps } from "../../../types/ProfileProps"

export const Information = ({ profile }: { profile: ProfileProps }) => {
  const InputElement = ({
    text,
    value,
    type,
  }: {
    text: string
    value: Object
    type?: string
  }) => {
    return (
      <Flex direction={"column"} mr={"20px"} mt={"10px"}>
        <Text>{text}</Text>

        <InputGroup>
          <InputLeftElement pointerEvents="none">
            <Icon color="gray.300" />
          </InputLeftElement>
          <Input
            id={text}
            type={type ? type : "text"}
            placeholder={`Enter ${text}`}
            bg={"#F8F9FA"}
            border={"1px solid #E9ECEF"}
            borderRadius={"20px"}
            defaultValue={String(value)}
            w={"320px"}
            required
          />
        </InputGroup>
      </Flex>
    )
  }

  const CheckboxElement = ({
    text,
    value,
  }: {
    text: string
    value: Object
  }) => {
    return (
      <Flex
        align={"center"}
        gap={2}
        bg={"#F8F9FA"}
        border={"1px solid #E9ECEF"}
        borderRadius={"20px"}
        px={"12px"}
        py={"7px"}
        mr={"20px"}
        mt={"10px"}
        w={"280px"}
      >
        <Icon color="gray.300" />
        <Text pl={"4px"}>{text}</Text>

        {value ? (
          <Checkbox
            id={text}
            size={"lg"}
            bg={"shade.100"}
            ml={"auto"}
            _checked={{
              "& .chakra-checkbox__control": {
                background: "firma.main",
                borderColor: "firma.main",
              },
            }}
            defaultChecked
          />
        ) : (
          <Checkbox
            id={text}
            size={"lg"}
            bg={"shade.100"}
            ml={"auto"}
            _checked={{
              "& .chakra-checkbox__control": {
                background: "firma.main",
                borderColor: "firma.main",
              },
            }}
          />
        )}
      </Flex>
    )
  }

  return (
    <Flex
      direction={"column"}
      position={"relative"}
      top={"-30px"}
      gap={"20px"}
      px={"30px"}
    >
      <Heading size={"md"}>Information</Heading>
      {/* Text Inputs */}
      <Flex wrap={"wrap"}>
        <InputElement text={"First Name"} value={profile.firstName} />
        <InputElement text={"Last Name"} value={profile.lastName} />
        <InputElement text={"Email"} value={profile.email} type={"email"} />
        <InputElement text={"Class Name"} value={profile.class} />
      </Flex>

      {/* Checkboxes */}
      <Flex wrap={"wrap"}>
        <CheckboxElement
          text={"Available For a New Project"}
          value={profile.available}
        />
        <CheckboxElement
          text={"Visiable on Staff Page"}
          value={profile.visiableInStaffPage}
        />
        <CheckboxElement text={"Graduated"} value={profile.graduated} />
      </Flex>

      <Heading size={"md"} mt={"20px"}>
        Biography
      </Heading>

      {/* About Me */}
      <Flex wrap={"wrap"}>
        <Flex direction={"column"} w={"full"}>
          <Text>About Me</Text>

          <Textarea
            id={"About Me"}
            placeholder={"Tell Us About Yourself"}
            bg={"#F8F9FA"}
            border={"1px solid #E9ECEF"}
            borderRadius={"20px"}
            defaultValue={profile.aboutMe}
            maxH={"200px"}
            minLength={50}
            maxLength={500}
            required
          />
        </Flex>
      </Flex>

      {/* Select Roles Section */}
    </Flex>
  )
}
