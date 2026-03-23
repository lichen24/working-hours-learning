import TrashIcon from "@/assets/admin-delete-icon.png"
import type { Role } from "@/types/role/response"
import type { Skill } from "@/types/skill/response"
import {
  Button,
  Flex,
  FormControl,
  FormLabel,
  Img,
  Input,
  Select,
  Stack,
} from "@chakra-ui/react"
import { Controller, useFieldArray, useFormContext } from "react-hook-form"
import ReactSelect, { type MultiValue } from "react-select"
interface RoleProps {
  roles: Role[]
  skills: Skill[]
}

type OptionType = {
  value: string
  label: string
}

export const ProjectPositions = ({ roles, skills }: RoleProps) => {
  const { control } = useFormContext()
  const { fields, append, remove } = useFieldArray({
    control,
    name: "openPositionsOnProject",
  })

  return (
    <Stack spacing={8} maxW="500px">
      {fields.map((field, index) => (
        <Flex key={field.id} gap={4}>
          <Controller
            name={`openPositionsOnProject.${index}.roleId`}
            control={control}
            render={({ field }) => (
              <FormControl isRequired={true}>
                <FormLabel fontSize="sm">Position Name</FormLabel>
                <Select
                  isRequired={true}
                  placeholder="Select Role"
                  value={field.value}
                  onChange={field.onChange}
                  fontSize="md"
                  borderColor="#EBEDF0"
                  _focus={{
                    borderColor: "blue.500",
                  }}
                  w={"12rem"}
                  bg="gray.50"
                  borderRadius="xl"
                  size="lg"
                  color="firma.text"
                >
                  {roles?.map((role) => (
                    <option key={role.id} value={role.id}>
                      {role.name}
                    </option>
                  ))}
                </Select>
              </FormControl>
            )}
          />
          <Controller
            name={`openPositionsOnProject.${index}.totalCount`}
            control={control}
            rules={{
              required: "Role count is required",
              min: {
                value: 1,
                message: "Role count must be at least 1",
              },
            }}
            render={({ field }) => (
              <FormControl isRequired={true}>
                <FormLabel fontSize="sm">Amount</FormLabel>
                <Input
                  min={1}
                  max={9999}
                  placeholder=""
                  type="number"
                  fontSize="l"
                  value={field.value}
                  onChange={field.onChange}
                  borderColor="#EBEDF0"
                  _focus={{
                    borderColor: "blue.500",
                  }}
                  bg="gray.50"
                  borderRadius="xl"
                  size="lg"
                  w="4rem"
                  color="firma.text"
                />
              </FormControl>
            )}
          />
          <Controller
            name={`openPositionsOnProject.${index}.skills`}
            control={control}
            render={({ field }) => (
              <FormControl isRequired={true}>
                <FormLabel fontSize="sm">Skills on role</FormLabel>
                <ReactSelect
                  required={true}
                  isMulti
                  closeMenuOnSelect={false}
                  options={skills.map((s) => ({ value: s.id, label: s.name }))}
                  value={skills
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
          {/*  TODO: confirmation*/}
          <Img
            mt="9%"
            src={TrashIcon}
            alt="Delete position"
            w="20px"
            h="20px"
            bg="white"
            onClick={() => remove(index)}
          />
        </Flex>
      ))}
      <Flex justify="flex-end">
        <Button onClick={() => append({ roleId: "", count: 0 })}>
          Add Position
        </Button>
      </Flex>
    </Stack>
  )
}
