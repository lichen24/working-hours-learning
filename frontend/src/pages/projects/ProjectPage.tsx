import PageContainer from "../../components/PageContainer"
import { Route } from "../../routes/projects/$projectId"
import { Divider, Flex, Spacer, Text, Center } from "@chakra-ui/react"
import { Tag } from "../../components/Tag"

// Data
import { projectGate2 } from "../../services/dummyData/projectGate20"
import { CalendarIcon } from "@chakra-ui/icons"

export default function ProjectPage() {
  const params = Route.useParams()
  // console.log("ProjectPage: porjectId", params.projectId)

  // Fetch the project data
  const data = projectGate2

  return (
    <PageContainer>
      <Flex
        border={"1px solid black"}
        // border={"1px solid #E9ECEF"}
        w={"80%"}
        my={"50px"}
        direction={"column"}
        p={"20px"}
      >
        {/* Header part, with project name, dates etc... */}
        <Flex align={"center"} justifyContent={"space-between"} w={"full"}>
          <Text fontSize={"36px"} fontWeight={700}>
            {data.projectName}
          </Text>

          <Tag text={data.projectStatus} gategory={"projectStatus"} />
        </Flex>

        {/* product owner, project manager, dates */}
        <Flex align={"center"} w={"full"} wrap={"wrap"} my={2}>
          <Flex shrink={0}>
            <Text color={"firma.shade"} pr={2}>
              Product Owner:{" "}
            </Text>
            <Text pr={4}>{data.productOwner}</Text>
          </Flex>

          <Flex shrink={0} my={1}>
            <Text color={"firma.shade"} pr={2}>
              Project manager:
            </Text>
            {/* // TODO: if no project manager, show "No project manager" */}
            {data.participants.map((participant) => {
              if (participant.role === "Project Manager") {
                return (
                  <Text key={participant.id} pr={4}>
                    {participant.name}
                  </Text>
                )
              }
            })}
          </Flex>

          <Spacer />

          <Flex align={"center"} wrap={"wrap"} my={1}>
            <CalendarIcon color={"firma.shade"} />
            <Text color={"firma.shade"} px={2}>
              Start:
            </Text>
            <Text pr={4}>{data.dates.startDate}</Text>

            <CalendarIcon color={"firma.shade"} />
            <Text color={"firma.shade"} px={2}>
              End:
            </Text>
            <Text pr={4}>{data.dates.endDate}</Text>

            <Flex shrink={0} align={"center"}>
              <CalendarIcon color={"#EA3C3C"} />
              <Text color={"#EA3C3C"} px={2}>
                Deadline: {data.dates.deadline}
              </Text>
            </Flex>
          </Flex>
        </Flex>

        <Divider />

        {/* Participants */}
        <Flex direction={"column"} w={"full"} h={100}></Flex>
      </Flex>
    </PageContainer>
  )
}
