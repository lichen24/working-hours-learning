import { Breadcrumbs } from "@/components/breadcrumbs"
import { AdminLayout } from "@/Layouts/admin"
import { Flex } from "@chakra-ui/react"
import { DescriptionBox } from "./components/view-description-box"
import { InfoBox } from "./components/view-info-box"

export const ViewCourse = () => {
  return (
    <AdminLayout>
      <Breadcrumbs previousSegment="Courses" currentSegment="View course" />
      <Flex my="45px">
        <Flex w="40%">
          <InfoBox />
        </Flex>
        <Flex maxW="891px" w="60%">
          <DescriptionBox />
        </Flex>
      </Flex>
    </AdminLayout>
  )
}
