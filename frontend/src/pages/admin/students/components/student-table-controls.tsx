import { courseAPI } from "@/services/API/course"
import type { Course } from "@/types/course/response"
import { StudentStatus } from "@/types/user/enums"
import { Button, Flex } from "@chakra-ui/react"
import { useEffect, useState } from "react"
import { EntriesDropDown } from "../../components/entries-drop-down"
import { SearchBar } from "../../components/searchbar"
import { DropdownMenu } from "./drop-down-menu.tsx"
import { TwoColumnDropdownMenu } from "./two-column-drop-down-menu.tsx"

interface Props {
  markStudentAs: string | null
  setMarkStudentAs: (status: string | null) => void

  status?: StudentStatus
  courses?: string[]
  years?: string[]
  searchValue?: string

  onStatusChange: (status?: StudentStatus) => void
  onCoursesChange: (courses: string[] | undefined) => void
  onYearsChange: (years: string[] | undefined) => void
  onSearch: (name: string | undefined) => void
}

const studentStatusOptions = [
  { label: "Active Students", status: StudentStatus.ACTIVE },
  { label: "Inactive Students", status: StudentStatus.INACTIVE },
  { label: "Graduated Students", status: StudentStatus.GRADUATED },
]

export const TableControls = ({
  markStudentAs,
  setMarkStudentAs,

  status,
  courses: selectedCourses,
  years: selectedYears,
  searchValue,

  onStatusChange,
  onCoursesChange,
  onYearsChange,
  onSearch,
}: Props) => {
  const [courseList, setCourseList] = useState<Course[]>([])
  const yearsList: string[] = []
  const currentYear = new Date().getFullYear()
  const pastYears = 8
  for (let i = 0; i < pastYears; i++) {
    yearsList.push(String(currentYear - i))
  }

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const courses = await courseAPI.getAll()
        setCourseList(courses.data)
      } catch (error) {
        console.error("Failed to fetch courses:", error)
      }
    }
    fetchCourses()
  }, [])

  const handleSearch = (query: string) => {
    if (query === "") {
      onSearch(undefined)
      return
    }
    onSearch(query)
  }

  return (
    <Flex gap="2%" alignItems="center" wrap="wrap" w="100%">
      <EntriesDropDown />
      {studentStatusOptions.map(({ status: btnStatus, label }) => (
        <Button
          key={label}
          onClick={() =>
            onStatusChange(status === btnStatus ? undefined : btnStatus)
          }
          variant={status === btnStatus ? "firma.main" : "white"}
          maxW="180px"
          h="50px"
          m="none"
        >
          {label}
        </Button>
      ))}
      <SearchBar handleSearch={handleSearch} searchValue={searchValue} />

      {status !== StudentStatus.GRADUATED && (
        <Flex gap="8" wrap="wrap">
          <TwoColumnDropdownMenu
            title="Courses"
            column1={courseList}
            column2={yearsList}
            selectedCourses={selectedCourses ?? []}
            selectedYears={selectedYears ?? []}
            onCoursesChange={onCoursesChange}
            onYearsChange={onYearsChange}
          />
          <DropdownMenu
            title="Mark as"
            items={["Graduate"]} // TODO: Add inactive and active when added to backend
            selected={markStudentAs}
            setSelected={setMarkStudentAs}
            status={status ?? StudentStatus.ACTIVE}
          />
        </Flex>
      )}
    </Flex>
  )
}
