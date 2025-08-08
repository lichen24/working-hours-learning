import React from "react"
import { Flex } from "@chakra-ui/react"
import NameIcon from "@/assets/register-icon.png"
import EmailIcon from "@/assets/sms.png"
import { TextInput } from "@/pages/admin/components/text-input.tsx"
import { ChangedData } from "@/pages/admin/profile/edit-profile.tsx"
import { IconInput } from "@/components/icon-input.tsx"

interface Props {
  data: ChangedData
  setData: React.Dispatch<React.SetStateAction<ChangedData>>
}

export const EditTextFields = ({ data, setData }: Props) => {
  const onDataChange = (field: keyof ChangedData, newData: string) => {
    setData((prev) => ({
      ...prev,
      [field]: newData,
    }))
  }

  return (
    <Flex direction="column" maxW="455px">
      <IconInput
        placeholder="Enter your first name"
        type="text"
        label="First Name"
        icon={NameIcon}
        value={data.firstName}
        onChange={(event) => onDataChange("firstName", event.target.value)}
      />
      <IconInput
        placeholder="Enter your last name"
        type="text"
        label="Last Name"
        icon={NameIcon}
        value={data.lastName}
        onChange={(event) => onDataChange("lastName", event.target.value)}
      />
      <IconInput
        placeholder="Enter your school e-mail"
        type="email"
        label="E-mail"
        icon={EmailIcon}
        value={data.email}
        onChange={(event) => onDataChange("email", event.target.value)}
      />
      <TextInput
        placeholder="Enter your discord profile username"
        type="text"
        label="Discord Profile Username"
        value={data.discord}
        onChange={(event) => onDataChange("discord", event.target.value)}
      />
      <TextInput
        placeholder="www.linkedin.com/YourUserName"
        type="url"
        label="LinkedIn Profile Link"
        value={data.linkedIn}
        onChange={(event) => onDataChange("linkedIn", event.target.value)}
      />
    </Flex>
  )
}
