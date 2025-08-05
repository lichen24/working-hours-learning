import peoplesmall from "@/assets/peoplesmall.png"
import { useAuth } from "@/hooks/use-auth"
import { courseAPI } from "@/services/API/course"
import { CourseEnrollmentPercentage } from "@/types/course/response"
import { displayErrorToast } from "@/utils/toast-manager"
import { Box, Flex, Text } from "@chakra-ui/react"
import { useEffect, useState } from "react"

export const StudentStatistic = () => {
  const { user } = useAuth()
  const [percentages, setPercentages] = useState<CourseEnrollmentPercentage[]>()

  useEffect(() => {
    const loadData = async () => {
      try {
        const percentages = await courseAPI.getEnrollmentPercentages()
        setPercentages(percentages)
      } catch (error) {
        displayErrorToast(error, null, {
          title: "Something went wrong",
          description:
            "Failed to load student statistics, please refresh the page to try again",
        })
      }
    }

    if (user) loadData()
  }, [])

  // Hardcoded for now, need to come up with better idea
  const scrollColors = [
    "#6473FF",
    "#DE9E21",
    "#2F953F",
    "#006AB8",
    "#2F123F",
    "#9173FF",
    "#1234BF",
  ]

  const scrollData = percentages?.map((course, index) => ({
    label: course.courseName,
    value: course.percentage,
    color: scrollColors[index],
  }))

  /* WORKING */
  const calculatePath = (value: number, index: number) => {
    const radius = 70
    const circumference = 2 * Math.PI * radius
    const offset = circumference - (value / 100) * circumference // Convert percentage to offset and how much should be filled
    let rotation = 0

    // Calculate starting position for each data segment
    if (scrollData) {
      for (let i = 0; i < index; i++) {
        rotation += (scrollData[i].value / 100) * 360
      }
      return {
        strokeDasharray: `${circumference} ${circumference}`,
        strokeDashoffset: offset,
        transform: `rotate(${rotation})`,
      }
    }
  }

  return (
    <Box
      w="465px"
      bg="#F8F9FA"
      border="1px solid #EBEDF0"
      pt="16px"
      pl="24px"
      pr="24px"
      pb="24px"
      borderRadius="8px"
      mb="50px"
    >
      <Text
        fontStyle="Poppins"
        fontSize="24px"
        color="#8385A4"
        fontWeight="500"
        mb="20px"
      >
        Student Statistics
      </Text>

      <Flex>
        {/* TEH CIRCLE NO TOUCHING */}
        <Box position="relative" w="170px" h="170px">
          <svg
            width="170px"
            height="170px"
            viewBox="0 0 170 170"
            style={{ transform: "rotate(-90deg)" }} // Start from top
          >
            {scrollData &&
              scrollData.map((item, index) => (
                <circle
                  key={item.label}
                  cx="85"
                  cy="85"
                  r="70"
                  fill="none"
                  stroke={item.color}
                  strokeWidth="25"
                  {...calculatePath(item.value, index)}
                  style={{
                    transformOrigin: "center",
                  }}
                />
              ))}
          </svg>
          <img
            src={peoplesmall}
            alt="Student Statistics"
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              width: "30px",
              height: "30px",
            }}
          />
        </Box>

        {/* WORKING NO TOUCHING SIR! */}
        <Flex direction="column" gap="8px" ml="12px" mt="12px">
          {scrollData &&
            scrollData.map((item) => (
              <Flex key={item.label} align="center" gap="8px">
                <Box w="13px" h="13px" borderRadius="4px" bg={item.color} />
                <Text fontSize="13px" color={item.color}>
                  {item.label} ({Math.round(item.value)}%)
                </Text>
              </Flex>
            ))}
        </Flex>
      </Flex>
    </Box>
  )
}
