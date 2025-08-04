import React, { useEffect, useState } from "react"
import { courseAPI } from "@/services/API/course"
import { Course } from "@/types/course/response"
import { StudentStatus } from "@/types/user/enums"
import { Button, Flex } from "@chakra-ui/react"
import { EntriesDropDown } from "../../components/entries-drop-down"
import { SearchBar } from "../../components/searchbar"
import { DropdownMenu } from "./drop-down-menu.tsx"
import { TwoColumnDropdownMenu } from "./two-column-drop-down-menu.tsx"
import { PaginationFilter } from "@/types/pagination/response.ts"

interface Props {
  markStudentAs: string | null
  setMarkStudentAs: (status: string | null) => void
  setTake: (take: number) => void
  setFilter: React.Dispatch<React.SetStateAction<PaginationFilter>>
  filter: PaginationFilter
}

const studentStatusOptions = [
  { label: "Active Students", status: StudentStatus.ACTIVE },
  { label: "Inactive Students", status: StudentStatus.INACTIVE },
  { label: "Graduated Students", status: StudentStatus.GRADUATED },
]

export const TableControls = ({
  markStudentAs,
  setMarkStudentAs,
  setTake,
  setFilter,
  filter,
}: Props) => {
  const [courses, setCourses] = useState<Course[]>([])
  const years: string[] = []
  const currentYear = new Date().getFullYear()
  const pastYears = 8
  for (let i = 0; i < pastYears; i++) {
    years.push(String(currentYear - i))
  }

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const courses = await courseAPI.getAll()
        setCourses(courses.data)
      } catch (error) {
        console.error("Failed to fetch courses:", error)
      }
    }
    fetchCourses()
  }, [])

  const handleSearch = (query: string) => {
    if (query === "") {
      // Remove the `name` key from the object
      const newFilter = { ...filter }
      if ("name" in newFilter) {
        delete newFilter.name
      }
      setFilter(newFilter)
      return
    }
    setFilter({
      ...filter,
      name: query,
    })
  }

  return (
    <Flex gap="8" alignItems="center" py="10px" wrap="wrap" w="100%">
      <EntriesDropDown setTake={setTake} />
      {studentStatusOptions.map(({ status, label }) => (
        <Button
          key={label}
          onClick={() => setFilter((prev) => ({ ...prev, status }))}
          variant={filter.status === status ? "firma.main" : "white"}
          maxW="180px"
          h="50px"
          m="none"
        >
          {label}
        </Button>
      ))}
      <SearchBar handleSearch={handleSearch} />

      {filter.status !== StudentStatus.GRADUATED && (
        <Flex gap="8" wrap="wrap">
          <TwoColumnDropdownMenu
            title="Courses"
            column1={courses}
            column2={years}
            filter={filter}
            setFilter={setFilter}
          />
          <DropdownMenu
            title="Mark as"
            items={["Graduate"]} // TODO: Add inactive and active when added to backend
            selected={markStudentAs}
            setSelected={setMarkStudentAs}
            filter={filter}
          />
        </Flex>
      )}
    </Flex>
  )
}
