import { Role } from "@/types/role/response"
import { Skill } from "@/types/skill/response"
import { RoleOnUser, SkillOnUser, User } from "@/types/user/response"
import { Flex, FormControl, FormLabel } from "@chakra-ui/react"
import { Dispatch, SetStateAction, useEffect, useState } from "react"
import { MenuElement } from "./drop-down-menu-element"

interface RoleProps {
  profile: User
  setProfile: Dispatch<SetStateAction<User>>
  roles: Role[]
}

export const SelectRoles = ({ profile, setProfile, roles }: RoleProps) => {
  // Map roles to RoleOnUser shape for dropdown values
  const allRoleOptions: RoleOnUser[] = roles.map((role) => ({
    id: role.id,
    name: role.name,
    isInterested: false,
  }))
  const [selectedRoles, setSelectedRoles] = useState(
    profile.roles.filter((r) => r.isInterested === true)
  ) // roles that the user has set as interesting

  const [selectedNotInterestedRoles, setSelectedNotInterestedRoles] = useState(
    profile.roles.filter((r) => r.isInterested === false)
  ) // roles the user has selected as not interesting

  useEffect(() => {
    const updatedRoles: RoleOnUser[] = [
      ...selectedRoles.map((role) => {
        const result: RoleOnUser = {
          id: role.id,
          name: role.name,
          isInterested: true,
        }
        return result
      }),
      ...selectedNotInterestedRoles.map((role) => {
        const result: RoleOnUser = {
          id: role.id,
          name: role.name,
          isInterested: false,
        }
        return result
      }),
    ]
    setProfile((prev) => ({ ...prev, roles: updatedRoles }))
  }, [selectedNotInterestedRoles, selectedRoles, setProfile])

  return (
    <Flex direction={"row"}>
      <Flex direction={"column"} mt={"20px"} flex={1}>
        <FormControl>
          <FormLabel fontSize={"15px"} mt={"20px"}>
            Interested In Roles
          </FormLabel>

          <MenuElement<RoleOnUser>
            values={allRoleOptions}
            selectedItems={selectedRoles}
            setSelectedItems={setSelectedRoles}
            profileData={profile}
          />
        </FormControl>
      </Flex>

      <Flex direction={"column"} mt={"20px"} flex={1}>
        <FormControl>
          <FormLabel fontSize={"15px"} mt={"20px"}>
            Not Interested In Roles
          </FormLabel>

          <MenuElement<RoleOnUser>
            values={allRoleOptions}
            selectedItems={selectedNotInterestedRoles}
            setSelectedItems={setSelectedNotInterestedRoles}
            profileData={profile}
          />
        </FormControl>
      </Flex>
    </Flex>
  )
}

interface SkillProps {
  profile: User
  setProfile: Dispatch<SetStateAction<User>>
  skills: Skill[]
}

export const SelectSkills = ({ profile, setProfile, skills }: SkillProps) => {
  // Map skills to SkillOnUser shape for dropdown values
  const allSkillOptions: SkillOnUser[] = skills.map((skill) => ({
    id: skill.id,
    name: skill.name,
    wantToLearn: false,
  }))
  const [selectedSkills, setSelectedSkills] = useState(
    profile.skills.filter((s) => s.wantToLearn === false)
  ) // Skills that the user has set as learned

  const [skillsToLearn, setSkillsToLearn] = useState(
    profile.skills.filter((s) => s.wantToLearn === true)
  ) // Skills that the user wants to learn

  useEffect(() => {
    const updatedSkills: SkillOnUser[] = [
      ...selectedSkills.map((skill) => {
        const result: SkillOnUser = {
          id: skill.id,
          name: skill.name,
          wantToLearn: false,
        }
        return result
      }),
      ...skillsToLearn.map((skill) => {
        const result: SkillOnUser = {
          id: skill.id,
          name: skill.name,
          wantToLearn: true,
        }
        return result
      }),
    ]
    setProfile((prev) => ({ ...prev, skills: updatedSkills }))
  }, [skillsToLearn, selectedSkills, setProfile])

  return (
    <Flex direction={"row"}>
      <Flex direction={"column"} mt={"20px"} flex={1}>
        <FormControl>
          <FormLabel fontSize={"15px"} mt={"20px"}>
            My Skills
          </FormLabel>

          <MenuElement<SkillOnUser>
            values={allSkillOptions}
            selectedItems={selectedSkills}
            setSelectedItems={setSelectedSkills}
            profileData={profile}
          />
        </FormControl>
      </Flex>

      <Flex direction={"column"} mt={"20px"} flex={1}>
        <FormControl>
          <FormLabel fontSize={"15px"} mt={"20px"}>
            Skills I Would Like To Learn
          </FormLabel>

          <MenuElement<SkillOnUser>
            values={allSkillOptions}
            selectedItems={skillsToLearn}
            setSelectedItems={setSkillsToLearn}
            profileData={profile}
          />
        </FormControl>
      </Flex>
    </Flex>
  )
}
