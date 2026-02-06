import { enGB } from "date-fns/locale"
import DatePicker, { registerLocale } from "react-datepicker"
import "react-datepicker/dist/react-datepicker.css"

import { TextInput } from "@/components/text-input"
import { ProjectLanguage, ProjectType } from "@/types/project/enums"
import type { Skill } from "@/types/skill/response"
import {
  Button,
  ButtonGroup,
  Checkbox,
  Flex,
  FormControl,
  FormErrorMessage,
  FormLabel,
  Select,
  Stack,
  Textarea,
} from "@chakra-ui/react"
import { Controller, useFormContext } from "react-hook-form"
import { ProjectSkillSelections } from "./project-skill-selections"

registerLocale("en-GB", enGB)

interface SkillProps {
  skills: Skill[]
  isEditMode?: boolean
}

const projectTypeSetup = {
  [ProjectType.EXTERNAL]: { text: "External" },
  [ProjectType.INTERNAL]: { text: "Internal" },
} as const
const languageSetup = {
  [ProjectLanguage.FINNISH]: { text: "FI" },
  [ProjectLanguage.ENGLISH]: { text: "ENG" },
  [ProjectLanguage.SWEDISH]: { text: "SE" },
} as const

export const ProjectDetailsForm = ({
  skills,
  isEditMode = false,
}: SkillProps) => {
  const { control } = useFormContext()

  return (
    <Stack spacing={8} maxW="450px">
      <Controller
        name="name"
        control={control}
        rules={{ required: "Project name is required" }}
        render={({ field }) => (
          <TextInput
            minLength={2}
            maxLength={60}
            label="Project Name"
            placeholder="Enter project name"
            type="text"
            isRequired
            value={field.value ?? ""}
            onChange={field.onChange}
            borderRadius="2xl"
          />
        )}
      />

      <Flex gap={6}>
        <Controller
          name="startDate"
          control={control}
          rules={{ required: "Start date is required" }}
          render={({ field }) => (
            <FormControl isRequired>
              <FormLabel>Start Date</FormLabel>
              <DatePicker
                locale="en-GB"
                selected={field.value ?? null}
                onChange={(date) => field.onChange(date)}
                placeholderText="YYYY-MM-DD"
              />
            </FormControl>
          )}
        />
        <Controller
          name="deadLine"
          control={control}
          rules={{ required: "Deadline is required" }}
          render={({ field }) => (
            <FormControl isRequired>
              <FormLabel>Deadline</FormLabel>
              <DatePicker
                locale="en-GB"
                selected={field.value ?? null}
                onChange={(date) => field.onChange(date)}
                placeholderText="YYYY-MM-DD"
              />
            </FormControl>
          )}
        />
        <Controller
          name="isUnderNDA"
          control={control}
          render={({ field }) => (
            <FormControl>
              <FormLabel fontSize="sm" mt={4}>
                NDA?
              </FormLabel>
              <Checkbox
                ml={2}
                isChecked={field.value}
                onChange={(e) => field.onChange(e.target.checked)}
                size="lg"
                variant="rounded"
              />
            </FormControl>
          )}
        />
      </Flex>
      <Flex w="12">
        <Controller
          name="applicationDeadline"
          control={control}
          render={({ field }) => (
            <TextInput
              w="sm"
              label="Application DeadLine"
              placeholder="YYYY-MM-DD"
              type="date"
              value={field.value ?? ""}
              onChange={field.onChange}
              borderRadius="2xl"
            />
          )}
        />
      </Flex>

      <Controller
        name="description"
        control={control}
        rules={{ required: "Description is required" }}
        render={({ field }) => (
          <FormControl isRequired>
            <FormLabel fontSize="sm" mt={5}>
              Description
            </FormLabel>
            <Textarea
              maxLength={3000}
              {...field}
              placeholder="Write here.."
              minH="120px"
              fontSize="md"
              borderColor="#EBEDF0"
              _focus={{
                borderColor: "blue.500",
              }}
              bg="gray.50"
              borderRadius="xl"
              size="lg"
            />
          </FormControl>
        )}
      />
      <Flex gap={10}>
        <Controller
          name="type"
          control={control}
          rules={{ required: "Project type is required" }}
          render={({ field }) => (
            <FormControl isRequired>
              <FormLabel fontSize="sm">Project Type</FormLabel>
              <Select
                {...field}
                placeholder="Select project type"
                fontSize="md"
                borderColor="#EBEDF0"
                _focus={{
                  borderColor: "blue.500",
                }}
                bg="gray.50"
                borderRadius="xl"
                size="lg"
              >
                {Object.entries(projectTypeSetup).map(([value, { text }]) => (
                  <option key={value} value={value}>
                    {text}
                  </option>
                ))}
              </Select>
            </FormControl>
          )}
        />
        <Controller
          name="languages"
          control={control}
          rules={{
            required: isEditMode ? false : "At least one language is required",
          }}
          render={({ field, fieldState }) => (
            <FormControl
              isRequired={!isEditMode}
              isInvalid={!!fieldState.error}
            >
              <FormLabel fontSize="sm">Languages</FormLabel>
              <ButtonGroup>
                {Object.entries(languageSetup).map(([value, { text }]) => {
                  const isSelected = field.value?.includes(value)
                  return (
                    <Button
                      key={value}
                      onClick={() => {
                        if (isEditMode) return // Disable editing in edit mode
                        if (isSelected) {
                          field.onChange(
                            field.value.filter((lang: string) => lang !== value)
                          )
                        } else {
                          field.onChange([...field.value, value])
                        }
                      }}
                      borderRadius="sm"
                      fontSize="md"
                      borderColor="#EBEDF0"
                      _focus={{
                        borderColor: "blue.500",
                      }}
                      bg={isSelected ? "firma.main" : "gray.50"}
                      color={isSelected ? "white" : "#AEB4BD"}
                      cursor={isEditMode ? "not-allowed" : "pointer"}
                      opacity={isEditMode ? 0.6 : 1}
                    >
                      {text}
                    </Button>
                  )
                })}
              </ButtonGroup>
              {fieldState.error && (
                <FormErrorMessage>{fieldState.error.message}</FormErrorMessage>
              )}
            </FormControl>
          )}
        />
      </Flex>

      <ProjectSkillSelections skills={skills} />
    </Stack>
  )
}
