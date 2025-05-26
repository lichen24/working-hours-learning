import { Breadcrumbs } from "@/components/breadcrumbs"
import { AdminLayout } from "@/Layouts/admin"
import { Flex } from "@chakra-ui/react"

export const EditCourse = () => {
  return (
    <AdminLayout>
      <Breadcrumbs previousSegment="Courses" currentSegment="Edit course" />
      <Flex my="45px">
        <Flex w="40%">{/* <InfoBox /> */}</Flex>
        <Flex w="60%">{/* <DescriptionBox /> */}</Flex>
      </Flex>
    </AdminLayout>
  )
}
