import { TextInput } from "@/pages/admin/components/text-input"
import { Checkbox, Flex, FormControl, FormLabel, Stack } from "@chakra-ui/react"
import { Controller, useFormContext } from "react-hook-form"

export const CourseFormData = () => {
  const { control } = useFormContext()

  return (
    <Stack spacing={8} w="xl" maxW="600px" ml={3}>
      <Controller
        name="name"
        control={control}
        rules={{ required: "Course name is required" }}
        render={({ field }) => (
          <TextInput
            label="Name"
            placeholder="Enter course name"
            type="text"
            isRequired
            value={field.value ?? ""}
            onChange={field.onChange}
            borderRadius="2xl"
          />
        )}
      />

      <Flex gap={6} maxW="600px">
        <Controller
          name="startDate"
          control={control}
          render={({ field }) => (
            <TextInput
              label="Start Date"
              placeholder="YYYY-MM-DD"
              type="date"
              value={field.value ?? ""}
              onChange={field.onChange}
              borderRadius="2xl"
            />
          )}
        />
        <Controller
          name="endDate"
          control={control}
          render={({ field }) => (
            <TextInput
              w="sm"
              label="Deadline"
              placeholder="YYYY-MM-DD"
              type="date"
              value={field.value ?? ""}
              onChange={field.onChange}
              borderRadius="2xl"
            />
          )}
        />
        <Controller
          name="priorityIndex"
          control={control}
          render={({ field }) => (
            <TextInput
              label="Priority 1-10"
              type="number"
              value={field.value ?? ""}
              onChange={field.onChange}
              borderRadius="2xl"
              placeholder={"-"}
            />
          )}
        />
      </Flex>
      <Flex gap="10">
        <Controller
          name="requiredHours"
          control={control}
          render={({ field }) => (
            <TextInput
              label="Required hours"
              type="number"
              value={field.value ?? ""}
              onChange={field.onChange}
              borderRadius="2xl"
              placeholder={"-"}
            />
          )}
        />
        <Controller
          name="isUnderNDA"
          control={control}
          render={({ field }) => (
            <FormControl>
              <FormLabel mt={4} fontSize="sm" fontWeight="medium">
                Active course?
              </FormLabel>
              <Checkbox
                isChecked={field.value}
                onChange={(e) => field.onChange(e.target.checked)}
                size="lg"
                variant="rounded"
              />
            </FormControl>
          )}
        />
      </Flex>
    </Stack>
  )
}
