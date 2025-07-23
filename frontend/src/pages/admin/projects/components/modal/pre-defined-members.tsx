import TrashIcon from "@/assets/admin-delete-icon.png"
import { TextInput } from "@/pages/admin/components/text-input"
import { roleAPI } from "@/services/API/role"
import { PaginationFilter } from "@/types/pagination/response"
import { PaginatedRoles } from "@/types/role/response"
import {
  Button,
  Flex,
  FormControl,
  FormLabel,
  Select,
  Stack,
  Img,
} from "@chakra-ui/react"
import { keepPreviousData, useQuery } from "@tanstack/react-query"
import { Controller, useFieldArray, useFormContext } from "react-hook-form"

const roleQuery = (
  offset: number,
  take: number,
  filters: PaginationFilter
) => ({
  queryKey: ["roles", offset, take, filters],
  queryFn: () => roleAPI.getAll(offset, take, filters),
  placeholderData: keepPreviousData,
})
interface Props {
  offset: number
  take: number
  filters: PaginationFilter
}

export const ProjectMemberSelection = ({ offset, take, filters }: Props) => {
  const { data: adminProjectRoleResponse } = useQuery<PaginatedRoles>(
    roleQuery(offset, take, filters)
  )
  const roles = adminProjectRoleResponse?.data ?? []

  const { control } = useFormContext()
  const { fields, append, remove } = useFieldArray({
    control,
    name: "members",
  })

  return (
    <Stack spacing={8} w="2xl" maxW="482px">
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
            name={`members.${index}.name`}
            control={control}
            render={({ field }) => (
              <TextInput
                label="Pre-defined Member Name"
                placeholder="Enter Name..."
                type="text"
                value={field.value ?? ""}
                onChange={field.onChange}
                borderRadius="2xl"
                w="50%"
              />
            )}
          />

          <Controller
            name={`members.${index}.roleId`}
            control={control}
            render={({ field }) => (
              <FormControl w="50%" mt="1%">
                <FormLabel>Role to be assigned</FormLabel>
                <Select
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
          w="40%"
          onClick={() => append({ name: "", roleId: "" })}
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
