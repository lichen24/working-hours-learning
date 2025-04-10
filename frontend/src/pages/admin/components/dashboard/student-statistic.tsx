import { getPercentagesOnCourse } from "@/services/API/admin"
import { Box, Flex, Text } from "@chakra-ui/react"
import { useEffect, useState } from "react"

/* NEEDS FROM BACKEND: Intern, ICT-Projects, Advanced ICT Project, Introduction to ICT */

export const StudentStatistic = () => {
  const [internPercents, setInternPercents] = useState(0)
  const [introPercents, setIntroPercents] = useState(0)
  const [ictPercents, setIctPercents] = useState(0)
  const [advancedPercents, setAdvancedPercents] = useState(0)

  useEffect(() => {
    const fetchPercentages = async () => {
      const { intern, intro, ict, advanced } = await getPercentagesOnCourse()
      setInternPercents(intern)
      setIntroPercents(intro)
      setIctPercents(ict)
      setAdvancedPercents(advanced)
    }
    fetchPercentages()
  }, [])

  const scrollData = [
    {
      label: "Intern ",
      value: internPercents,
      color: "#6473FF",
    },
    {
      label: "ICT Projects",
      value: ictPercents,
      color: "#DE9E21",
    },
    {
      label: "Advanced ICT Project",
      value: advancedPercents,
      color: "#2F953F",
    },
    {
      label: "Introduction to ICT",
      value: introPercents,
      color: "#006AB8",
    },
  ]

  /* WORKING */
  const calculatePath = (value: number, index: number) => {
    const radius = 70
    const circumference = 2 * Math.PI * radius
    const offset = circumference - (value / 100) * circumference // Convert percentage to offset and how much should be filled
    let rotation = 0

    // Calculate starting position for each data segment
    for (let i = 0; i < index; i++) {
      rotation += (scrollData[i].value / 100) * 360
    }
    return {
      strokeDasharray: `${circumference} ${circumference}`,
      strokeDashoffset: offset,
      transform: `rotate(${rotation})`,
    }
  }

  return (
    <Box
      w="412px"
      h="272px"
      bg="#F8F9FA"
      border="1px solid #EBEDF0"
      pt="16px"
      pl="24px"
      pr="24px"
      pb="24px"
      borderRadius="8px"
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

      <Flex w="377px" h="170px">
        {/* TEH CIRCLE NO TOUCHING */}
        <Box position="relative" w="170px" h="170px">
          <svg
            width="170px"
            height="170px"
            viewBox="0 0 170 170"
            style={{ transform: "rotate(-90deg)" }} // Start from top
          >
            {scrollData.map((item, index) => (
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
            src="/src/assets/people-small.png"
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
        <Flex direction="column" gap="8px" ml="12px" mt="32px">
          {scrollData.map((item) => (
            <Flex key={item.label} align="center" gap="8px">
              <Box w="13px" h="13px" borderRadius="4px" bg={item.color} />
              <Text fontSize="13px" color={item.color}>
                {item.label} ({item.value}%)
              </Text>
            </Flex>
          ))}
        </Flex>
      </Flex>
    </Box>
  )
}
