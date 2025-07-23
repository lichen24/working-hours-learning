import TrashIcon from "@/assets/admin-delete-icon.png"
import { roleAPI } from "@/services/API/role"
import { PaginatedRoles } from "@/types/role/response"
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
import { keepPreviousData, useQuery } from "@tanstack/react-query"
import { Controller, useFieldArray, useFormContext } from "react-hook-form"

const roleQuery = () => ({
  queryKey: ["roles"],
  queryFn: () => roleAPI.getAll(),
  placeholderData: keepPreviousData,
})

export const ProjectPositions = () => {
  const { data: adminProjectRoleResponse } =
    useQuery<PaginatedRoles>(roleQuery())
  const roles = adminProjectRoleResponse?.data ?? []

  const { control } = useFormContext()
  const { fields, append, remove } = useFieldArray({
    control,
    name: "positions",
  })

  return (
    <Stack spacing={8} w="2xl" maxW="482px">
      {fields.map((field, index) => (
        <Flex key={field.id} gap={4}>
          <Controller
            name={`positions.${index}.roleId`}
            control={control}
            render={({ field }) => (
              <FormControl>
                <FormLabel>Position Name</FormLabel>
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
          <Controller
            name={`positions.${index}.roleCount`}
            control={control}
            rules={{
              required: "Role count is required",
              min: {
                value: 1,
                message: "Role count must be at least 1",
              },
            }}
            render={({ field }) => (
              <FormControl>
                <FormLabel>Required member?</FormLabel>
                <Input
                  placeholder="Select number for this role"
                  type="number"
                  fontSize="xs"
                  value={field.value}
                  onChange={field.onChange}
                  borderColor="#EBEDF0"
                  _focus={{
                    borderColor: "blue.500",
                  }}
                  bg="gray.50"
                  borderRadius="xl"
                  size="lg"
                  color="firma.text"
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
        <Button onClick={() => append({ roleId: "", roleCount: 0 })}>
          Add Position
        </Button>
      </Flex>
    </Stack>
  )
}
