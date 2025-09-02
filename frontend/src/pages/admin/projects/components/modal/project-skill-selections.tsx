import { SkillType } from "@/types/skill/enums"
import { Skill } from "@/types/skill/response"
import { Flex, FormControl, FormLabel } from "@chakra-ui/react"
import { Controller, useFormContext } from "react-hook-form"
import ReactSelect, { MultiValue } from "react-select"

interface ProjectSkillProps {
  skills: Skill[]
}
type OptionType = {
  value: string
  label: string
}
export const ProjectSkillSelections = ({ skills }: ProjectSkillProps) => {
  const { control } = useFormContext()

  const softSkillsList = skills.filter(
    (skill) => skill.type === SkillType.SOFTSKILL
  )

  const technologySkillsList = skills.filter(
    (skill) => skill.type === SkillType.TECHNOLOGY
  )

  return (
    <Flex gap={4}>
      <Controller
        name="skills"
        control={control}
        defaultValue={[]}
        render={({ field }) => (
          <FormControl>
            <FormLabel fontSize="sm">Soft Skills</FormLabel>
            <ReactSelect
              menuPlacement="top"
              isMulti
              closeMenuOnSelect={false}
              options={softSkillsList.map((s) => ({
                value: s.id,
                label: s.name,
              }))}
              defaultValue={softSkillsList
                .filter((s) => field.value?.includes(s.id))
                .map((s) => ({ value: s.id, label: s.name }))}
              onChange={(selected: MultiValue<OptionType>) =>
                field.onChange(selected.map((s) => s.value))
              }
              placeholder="Select skills"
              styles={{
                control: (base, state) => ({
                  ...base,
                  backgroundColor: "var(--chakra-colors-gray-50)",
                  borderColor: state.isFocused
                    ? "var(--chakra-colors-blue-500)"
                    : "#EBEDF0",
                  borderRadius: "0.75rem",
                  minWidth: "12rem",
                  minHeight: "48px",
                  fontSize: "1rem",
                  color: "var(--chakra-colors-firma-text)",
                  boxShadow: state.isFocused
                    ? "0 0 0 1px var(--chakra-colors-blue-500)"
                    : base.boxShadow,
                  "&:hover": {
                    borderColor: state.isFocused
                      ? "var(--chakra-colors-blue-500)"
                      : "#EBEDF0",
                  },
                }),
                placeholder: (base) => ({
                  ...base,
                  color: "var(--chakra-colors-firma-text)",
                }),
              }}
            />
          </FormControl>
        )}
      />

      <Controller
        name="skills"
        control={control}
        defaultValue={[]}
        render={({ field }) => (
          <FormControl>
            <FormLabel fontSize="sm">Technology Skills</FormLabel>
            <ReactSelect
              menuPlacement="top"
              isMulti
              closeMenuOnSelect={false}
              options={technologySkillsList.map((s) => ({
                value: s.id,
                label: s.name,
              }))}
              defaultValue={technologySkillsList
                .filter((s) => field.value?.includes(s.id))
                .map((s) => ({ value: s.id, label: s.name }))}
              onChange={(selected: MultiValue<OptionType>) =>
                field.onChange(selected.map((s) => s.value))
              }
              placeholder="Select skills"
              styles={{
                control: (base, state) => ({
                  ...base,
                  backgroundColor: "var(--chakra-colors-gray-50)",
                  borderColor: state.isFocused
                    ? "var(--chakra-colors-blue-500)"
                    : "#EBEDF0",
                  borderRadius: "0.75rem",
                  minWidth: "12rem",
                  minHeight: "48px",
                  fontSize: "1rem",
                  color: "var(--chakra-colors-firma-text)",
                  boxShadow: state.isFocused
                    ? "0 0 0 1px var(--chakra-colors-blue-500)"
                    : base.boxShadow,
                  "&:hover": {
                    borderColor: state.isFocused
                      ? "var(--chakra-colors-blue-500)"
                      : "#EBEDF0",
                  },
                }),
                placeholder: (base) => ({
                  ...base,
                  color: "var(--chakra-colors-firma-text)",
                }),
              }}
            />
          </FormControl>
        )}
      />
    </Flex>
  )
}
