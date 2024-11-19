import { Box, Text, Flex } from "@chakra-ui/react"

/* NEEDS FROM BACKEND: Intern, ICT-Projects, Advanced ICT Project, Introduction to ICT */

export const StudentStatistic = () => {
  const scrollData = [
    {
      label: "Intern ",
      value: 58,
      color: "#6473FF",
    },
    {
      label: "ICT Projects",
      value: 14,
      color: "#DE9E21",
    },
    {
      label: "Advanced ICT Project",
      value: 14,
      color: "#2F953F",
    },
    {
      label: "Introduction to ICT",
      value: 14,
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
    console.log(scrollData)
    console.log("circumference", circumference)
    console.log("offset", offset)
    console.log("rotation", rotation)
    console.log("value", value)
    console.log("radius", radius)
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
