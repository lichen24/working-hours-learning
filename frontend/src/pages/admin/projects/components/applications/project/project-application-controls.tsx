import { EntriesDropDown } from "@/pages/admin/components/entries-drop-down"
import {
  ApplicationPriority,
  ApplicationStatus,
} from "@/types/application/enums"
import { PaginationFilter } from "@/types/pagination/response"
import { Button, Flex } from "@chakra-ui/react"
import { useState } from "react"
import { ApplicationPriorityDropdown } from "./application-priority-dropdown"

interface Props {
  setTake: (take: number) => void
  filter: PaginationFilter
  setFilter: React.Dispatch<React.SetStateAction<PaginationFilter>>
}

export const ProjectApplicationControls = ({
  setTake,
  filter,
  setFilter,
}: Props) => {
  const [selectedPriority, setSelectedPriority] =
    useState<ApplicationPriority | null>(null)

  const handlePrioritySelect = (item: ApplicationPriority) => {
    const newPriority = item === selectedPriority ? null : item
    setSelectedPriority(newPriority ?? null)
    setFilter((prev) => ({
      ...prev,
      priority: newPriority ?? undefined,
    }))
  }

  return (
    <Flex alignItems="center" justify="space-between" w="full" wrap="wrap">
      <EntriesDropDown setTake={setTake} />

      <Flex alignItems="center" gap="3%">
        <Button
          py="1.5rem"
          px="1.5rem"
          onClick={() =>
            setFilter((prev) => ({ ...prev, status: ApplicationStatus.OPEN }))
          }
          variant={
            filter.status === ApplicationStatus.OPEN ? "primary" : "white"
          }
        >
          Active Applications
        </Button>
        <Button
          py="1.5rem"
          px="1.5rem"
          onClick={() =>
            setFilter((prev) => ({
              ...prev,
              status: ApplicationStatus.REJECTED,
            }))
          }
          variant={
            filter.status === ApplicationStatus.REJECTED ? "primary" : "white"
          }
        >
          Declined Applications
        </Button>

        <Button
          py="1.5rem"
          px="1.5rem"
          onClick={() =>
            setFilter((prev) => ({
              ...prev,
              status: ApplicationStatus.ACCEPTED,
            }))
          }
          variant={
            filter.status === ApplicationStatus.ACCEPTED ? "primary" : "white"
          }
        >
          Accepted Applications
        </Button>

        <ApplicationPriorityDropdown
          selected={selectedPriority}
          onSelect={handlePrioritySelect}
        />
      </Flex>
    </Flex>
  )
}
