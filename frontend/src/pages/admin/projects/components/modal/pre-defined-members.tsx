import TrashIcon from "@/assets/admin-delete-icon.png"
import { TextInput } from "@/components/text-input"
import { userAPI } from "@/services/API/user"
import type { Role } from "@/types/role/response"
import { StudentStatus } from "@/types/user/enums"
import type { StudentAdminResponse } from "@/types/user/response"
import {
  Button,
  Flex,
  FormControl,
  FormLabel,
  Img,
  Select,
  Stack,
} from "@chakra-ui/react"
import { useQuery } from "@tanstack/react-query"
import { Controller, useFieldArray, useFormContext } from "react-hook-form"
import ReactSelect, { type SingleValue } from "react-select"
import type { Members } from "../project-modal"
interface RoleProps {
  roles: Role[]
  existingMembers?: Members[]
}
type OptionType = {
  value: string
  label: string
}
export const ProjectMemberSelection = ({ roles }: RoleProps) => {
  const { control } = useFormContext()
  const { fields, append, remove } = useFieldArray({
    control,
    name: "projectMembers",
  })

  const studentsQuery = (status: StudentStatus[]) => ({
    queryKey: ["users", status],
    queryFn: () => userAPI.getAllStudents({ status }),
  })

  const { data: userData } = useQuery<StudentAdminResponse>(
    studentsQuery([StudentStatus.ACTIVE, StudentStatus.INACTIVE])
  )
  const users = userData?.data.map((data) => data?.user) ?? []

  return (
    <Stack spacing={8} w="2xl" maxW="500px">
      <Controller
        name="projectOwner"
        control={control}
        rules={{ required: "Project has to have project owner" }}
        render={({ field }) => (
          <TextInput
            label="Project Owner Name"
            placeholder="Enter Name..."
            type="text"
            isRequired
            maxLength={80}
            value={field.value ?? ""}
            onChange={field.onChange}
            borderRadius="2xl"
            w="48%"
          />
        )}
      />

      {fields.map((field, index) => (
        <Flex gap={4} key={field.id}>
          <Controller
            name={`projectMembers.${index}.userId`}
            control={control}
            render={({ field }) => (
              <FormControl>
                <FormLabel fontSize="sm">Member Name</FormLabel>

                <ReactSelect
                  isSearchable={true}
                  required={true}
                  options={users.map((user) => ({
                    value: user?.id ?? "",
                    label: `${user?.firstName} ${user?.lastName}`,
                  }))}
                  value={users
                    .filter((user) => field.value?.includes(user?.id))
                    .map((user) => ({
                      value: user?.id ?? "",
                      label: `${user?.firstName} ${user?.lastName}`,
                    }))}
                  onChange={(newValue: SingleValue<OptionType>) =>
                    field.onChange(newValue?.value)
                  }
                  placeholder="Enter name..."
                  styles={{
                    control: (base, state) => ({
                      ...base,
                      backgroundColor: "var(--chakra-colors-gray-50)",
                      borderColor: state.isFocused
                        ? "var(--chakra-colors-blue-500)"
                        : "#EBEDF0",
                      borderRadius: "0.75rem",
                      width: "12rem",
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
            name={`projectMembers.${index}.roleId`}
            control={control}
            render={({ field }) => (
              <FormControl>
                <FormLabel fontSize="sm">Role to be assigned</FormLabel>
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
                  bg="gray.50"
                  borderRadius="xl"
                  size="lg"
                  w="12rem"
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

          <Img
            mt="10%"
            src={TrashIcon}
            alt="Delete position"
            w="20px"
            h="20px"
            bg="white"
            onClick={() => remove(index)}
          />
        </Flex>
      ))}
      {/* adds more members if needed */}

      <Flex justifyContent="flex-end">
        <Button
          // maxW="40%"
          onClick={() => append({ userId: "", roleId: "" })}
          bg="firma.main"
          color="white"
          _hover={{
            bg: "firma.main",
          }}
        >
          Add more members
        </Button>
      </Flex>
    </Stack>
  )
}
