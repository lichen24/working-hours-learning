import { Breadcrumbs } from "@/components/breadcrumbs"
import { AdminLayout } from "@/layouts/admin"
import { Route } from "@/routes/admin/projects/$projectId"
import { Flex, Text } from "@chakra-ui/react"
import { DescriptionBox } from "./description-box"
import { InfoBox } from "./info-box"

export const ViewProject = () => {
  const { project } = Route.useLoaderData()
  return (
    <AdminLayout>
      <Breadcrumbs previousSegment="Projects" currentSegment="View project" />
      <Flex mt="10" mb="2">
        <Text fontSize="3xl" fontWeight={"semibold"}>
          {project.name}
        </Text>
      </Flex>
      <Flex>
        <Flex w="40%">
          <InfoBox />
        </Flex>
        <Flex w="70%">
          <DescriptionBox />
        </Flex>
      </Flex>
    </AdminLayout>
  )
}
