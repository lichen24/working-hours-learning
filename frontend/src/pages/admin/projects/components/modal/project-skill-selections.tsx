import { skillAPI } from "@/services/API/skill"
import { PaginationFilter } from "@/types/pagination/response"
import { SkillType } from "@/types/skill/enums"
import { PaginatedSkills } from "@/types/skill/response"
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
import { keepPreviousData, useQuery } from "@tanstack/react-query"
import { useMemo, useEffect } from "react"
import { Controller, useFormContext, useWatch } from "react-hook-form"

const skillQuery = (
  offset?: number,
  take?: number,
  filters?: PaginationFilter
) => ({
  queryKey: ["skills", take, offset, filters],
  queryFn: () => skillAPI.getAll(offset, take, filters),
  placeholderData: keepPreviousData,
})

interface Props {
  offset: number
  take: number
  filters: PaginationFilter
}

export const ProjectSkillSelections = ({ take, offset, filters }: Props) => {
  const { data: skillsResponse } = useQuery<PaginatedSkills>(
    skillQuery(offset, take, filters)
  )
  const skills = skillsResponse?.data ?? []

  const { control, setValue } = useFormContext()

  const softSkills = useWatch({ control, name: "softSkills" })
  const technologySkills = useWatch({ control, name: "technologySkills" })

  const { softSkillsList, technologySkillsList } = useMemo(() => {
    if (!skills) return { softSkillsList: [], technologySkillsList: [] }

    return {
      softSkillsList: skills.filter(
        (skill) => skill.type === SkillType.SOFTSKILL
      ),
      technologySkillsList: skills.filter(
        (skill) => skill.type === SkillType.TECHNOLOGY
      ),
    }
  }, [skills])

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
            <FormLabel>Soft Skills</FormLabel>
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
            <FormLabel>Technology Skills</FormLabel>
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
