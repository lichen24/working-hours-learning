import { SkillType } from "@/types/skill/enums"
import { Skill } from "@/types/skill/response"
import {
  Flex,
  FormControl,
  FormLabel,
  Select,
  Tag,
  TagCloseButton,
  TagLabel,
  Wrap,
} from "@chakra-ui/react"
import { useEffect, useMemo } from "react"
import { Controller, useFormContext, useWatch } from "react-hook-form"

interface ProjectSkillProps {
  skills: Skill[]

  existingSkills?: string[]
}
export const ProjectSkillSelections = ({
  skills,

  existingSkills,
}: ProjectSkillProps) => {
  const { control, setValue } = useFormContext()

  const softSkills = useWatch({ control, name: "softSkills" })
  const technologySkills = useWatch({ control, name: "technologySkills" })

  const { softSkillsList, technologySkillsList } = useMemo(() => {
    if (!skills) return { softSkillsList: [], technologySkillsList: [] }

    const softSkillsList = skills.filter(
      (skill) => skill.type === SkillType.SOFTSKILL
    )

    const technologySkillsList = skills.filter(
      (skill) => skill.type === SkillType.TECHNOLOGY
    )

    return {
      softSkillsList,
      technologySkillsList,
    }
  }, [skills])

  // Now set values in a useEffect, running when existingSkills or filtered lists change
  useEffect(() => {
    if (!softSkillsList || !technologySkillsList) return

    const existingSoftSkills = softSkillsList
      .map((t) => {
        for (const skill of existingSkills || []) {
          if (skill.match(t.id)) {
            return t.id
          }
        }
        return null
      })
      .filter(Boolean)

    const existingTechnologySkills = technologySkillsList
      .map((t) => {
        for (const skill of existingSkills || []) {
          if (skill.match(t.id)) {
            return t.id
          }
        }
        return null
      })
      .filter(Boolean)

    setValue("softSkills", existingSoftSkills)
    setValue("technologySkills", existingTechnologySkills)
  }, [existingSkills, softSkillsList, technologySkillsList, setValue])

  // Combine both arrays into a single skills array whenever either changes
  useEffect(() => {
    const combinedSkills = [...(softSkills || []), ...(technologySkills || [])]
    setValue("skills", combinedSkills)
  }, [softSkills, technologySkills, setValue])

  // SkillTags
  const renderSkillTags = (
    selectedIds: string[],
    onChange: (value: string[]) => void
  ) => {
    if (!selectedIds || selectedIds.length === 0) return null
    return (
      <Wrap mt={3}>
        {selectedIds.map((id) => {
          const skill = skills?.find((skill) => skill.id === id)
          if (!skill) return null
          return (
            <Tag key={id} colorScheme="gray" borderRadius="full">
              <TagLabel>{skill.name}</TagLabel>

              <TagCloseButton
                onClick={() =>
                  onChange(selectedIds.filter((value) => value !== id))
                }
              />
            </Tag>
          )
        })}
      </Wrap>
    )
  }

  return (
    <Flex gap={4}>
      <Controller
        name="softSkills"
        control={control}
        defaultValue={[]}
        render={({ field }) => (
          <FormControl>
            <FormLabel fontSize="sm">Soft Skills</FormLabel>

            <Select
              placeholder="Select soft skills"
              value=""
              onChange={(e) => {
                const newValue = e.target.value
                if (newValue && !field.value?.includes(newValue)) {
                  field.onChange([...(field.value || []), newValue])
                }
              }}
              fontSize="md"
              borderColor="#EBEDF0"
              _focus={{
                borderColor: "blue.500",
              }}
              bg="gray.50"
              borderRadius="xl"
              size="lg"
            >
              {softSkillsList.map((skill) => (
                <option
                  key={skill.id}
                  value={skill.id}
                  disabled={field.value?.includes(skill.id)}
                >
                  {skill.name}
                </option>
              ))}
            </Select>

            {renderSkillTags(field.value || [], field.onChange)}
          </FormControl>
        )}
      />

      <Controller
        name="technologySkills"
        control={control}
        defaultValue={[]}
        render={({ field }) => (
          <FormControl>
            <FormLabel fontSize="sm">Technology Skills</FormLabel>

            <Select
              placeholder="Select tech skills"
              value=""
              onChange={(e) => {
                const newValue = e.target.value
                if (newValue && !field.value?.includes(newValue)) {
                  field.onChange([...(field.value || []), newValue])
                }
              }}
              fontSize="md"
              borderColor="#EBEDF0"
              _focus={{
                borderColor: "blue.500",
              }}
              bg="gray.50"
              borderRadius="xl"
              size="lg"
            >
              {technologySkillsList.map((skill) => (
                <option
                  key={skill.id}
                  value={skill.id}
                  disabled={field.value?.includes(skill.id)}
                >
                  {skill.name}
                </option>
              ))}
            </Select>
            {renderSkillTags(field.value || [], field.onChange)}
          </FormControl>
        )}
      />
    </Flex>
  )
}
