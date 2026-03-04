import type { CompetenceTrack } from "@/types/competence-track/response"
import type { RoleOnUser, SkillOnUser, User } from "@/types/user/response"
import { SmallCloseIcon } from "@chakra-ui/icons"
import {
  Button,
  Flex,
  Menu,
  MenuButton,
  MenuItem,
  MenuItemOption,
  MenuList,
  MenuOptionGroup,
  Text,
} from "@chakra-ui/react"
import { type Dispatch, type SetStateAction, useState } from "react"
import { BsChevronDown } from "react-icons/bs"
import { IconBox } from "../../../components/icon-box"

interface MenuWithIconProps {
  icon: React.ReactNode
  title: string
  defaultValue: string | undefined | number
  menuOptions: CompetenceTrack[] | string[]
  setter: Dispatch<SetStateAction<User>> | null
  type: string
}

export const MenuWithIcon = ({
  icon,
  title,
  defaultValue,
  menuOptions,
  setter,
  type,
}: MenuWithIconProps) => {
  const [value, setValue] = useState(defaultValue)

  const isTrack = (item: CompetenceTrack | string): item is CompetenceTrack => {
    return (item as CompetenceTrack).fullName !== undefined
  }

  const handleMenuItemClick = (item: CompetenceTrack | string) => {
    setValue(isTrack(item) ? item.fullName : item)

    if (setter) {
      if (!isTrack(item)) {
        setter((prev) => ({
          ...prev,
          studentProfile: {
            enrollmentYear: item as unknown as number,
            hasGraduated: prev.studentProfile?.hasGraduated ?? null,
            studyTrack: prev.studentProfile?.studyTrack || "",
            competenceTrack: prev.studentProfile?.competenceTrack || "",
            shortTrackName: "",
            studentId: prev.studentProfile?.studentId || "",
          },
        }))
      } else if (type === "CompetenceTrack") {
        setter((prev) => ({
          ...prev,
          studentProfile: {
            enrollmentYear: prev.studentProfile?.enrollmentYear ?? 0,
            hasGraduated: prev.studentProfile?.hasGraduated ?? null,
            studyTrack: prev.studentProfile?.studyTrack || "",
            competenceTrack: item.fullName,
            shortTrackName: "",
            studentId: prev.studentProfile?.studentId || "",
          },
        }))
      } else {
        setter((prev) => ({
          ...prev,
          studentProfile: {
            enrollmentYear: prev.studentProfile?.enrollmentYear ?? 0,
            hasGraduated: prev.studentProfile?.hasGraduated ?? null,
            studyTrack: item.fullName,
            competenceTrack: prev.studentProfile?.competenceTrack || "",
            shortTrackName: "",
            studentId: prev.studentProfile?.studentId || "",
          },
        }))
      }
    }
  }

  return (
    <Flex mt={"22.5px"} mr={"15px"} wrap={"wrap"}>
      <Menu>
        <IconBox icon={icon} size={"45px"} />

        <MenuButton
          as={Button}
          rightIcon={<BsChevronDown />}
          variant={"white"}
          bg={"transparent"}
          border={"none"}
          color={"firma.text"}
          h={"50px"}
          w={{ lg: "235px" }}
          textAlign={"left"}
          _hover={{ boxShadow: "none" }}
        >
          <Text
            color={"firma.shade"}
            fontSize={"15px"}
            position={"relative"}
            top={"-5px"}
          >
            {title}
          </Text>
          <Text
            id={title}
            whiteSpace={"nowrap"}
            overflow={"hidden"}
            textOverflow={"ellipsis"}
            pb={"1rem"}
            w={{ lg: "180px" }}
          >
            {value}
          </Text>
        </MenuButton>

        <MenuList>
          {menuOptions.map((item) => {
            const key = isTrack(item) ? item.id : String(item)
            return (
              <MenuItem key={key} onClick={() => handleMenuItemClick(item)}>
                {isTrack(item) ? `${item.fullName} (${item.shortName})` : item}
              </MenuItem>
            )
          })}
        </MenuList>
      </Menu>
    </Flex>
  )
}

export interface MenuProps<T extends { id: string; name: string }> {
  selectedItems: T[]
  setSelectedItems: Dispatch<SetStateAction<T[]>>
  values: T[]
  profileData: User
}

export function MenuElement<T extends { id: string; name: string }>({
  values,
  selectedItems,
  setSelectedItems,
  profileData,
}: MenuProps<T>) {
  function removeItem(item: T) {
    setSelectedItems(selectedItems.filter((i) => i.id !== item.id))
  }

  function handleMenuItemClick(item: T) {
    if (selectedItems.some((i) => i.id === item.id)) {
      removeItem(item)
      return
    }
    setSelectedItems([...selectedItems, item])
  }

  return (
    <>
      <Menu closeOnSelect={false}>
        <MenuButton
          as={Button}
          rightIcon={<BsChevronDown />}
          bg={"white"}
          borderColor={"#E9ECEF"}
          color={"firma.text"}
          _hover={{ boxShadow: "none" }}
          width={"95%"}
        >
          select...
        </MenuButton>

        <MenuList>
          <MenuOptionGroup
            type="checkbox"
            value={selectedItems.map((i) => i.name)}
          >
            <div style={{ maxHeight: "300px", overflowY: "auto" }}>
              {values.map((value) => {
                const existingInProfile =
                  profileData.roles.some(
                    (role: RoleOnUser) => role.id === value.id
                  ) ||
                  profileData.skills.some(
                    (skill: SkillOnUser) => skill.id === value.id
                  )

                const isSelected = selectedItems.some(
                  (item) => item.id === value.id
                )

                const disabled = existingInProfile && !isSelected

                const optionColor = isSelected
                  ? "#6473FF"
                  : existingInProfile
                    ? "#6B7280"
                    : undefined
                const optionOpacity = disabled ? 0.6 : 1

                return (
                  <MenuItemOption
                    value={value.name}
                    key={value.id}
                    onClick={() => handleMenuItemClick(value)}
                    isDisabled={disabled}
                    color={optionColor}
                    opacity={optionOpacity}
                  >
                    {value.name}
                  </MenuItemOption>
                )
              })}
            </div>
          </MenuOptionGroup>
        </MenuList>
      </Menu>

      <Flex minH={"50px"} w={"100%"} wrap={"wrap"}>
        {selectedItems.map((value) => {
          return (
            <Button
              key={value.id}
              variant={"gentleWhite"}
              rightIcon={<SmallCloseIcon />}
              onClick={() => removeItem(value)}
            >
              {value.name}
            </Button>
          )
        })}
      </Flex>
    </>
  )
}
