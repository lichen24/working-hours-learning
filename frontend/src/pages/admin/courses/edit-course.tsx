import { Breadcrumbs } from "@/components/breadcrumbs"
import { AdminLayout } from "@/Layouts/admin"
import { Flex } from "@chakra-ui/react"
import { EditDescriptionBox } from "./components/edit-description-box"
import { EditInfoBox } from "./components/edit-info-box"

export const EditCourse = () => {
  return (
    <AdminLayout>
      <Breadcrumbs previousSegment="Courses" currentSegment="Edit course" />
      <Flex my="45px">
        <Flex w="40%">
          <EditInfoBox />
        </Flex>
        <Flex w="60%">
          <EditDescriptionBox />
        </Flex>
      </Flex>
    </AdminLayout>
  )
}
