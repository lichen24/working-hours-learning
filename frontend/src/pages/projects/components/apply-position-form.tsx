import React, { useState, forwardRef, useImperativeHandle } from "react"

import {
  Flex,
  FormControl,
  FormLabel,
  Select,
  Text,
  Textarea,
  useColorModeValue,
} from "@chakra-ui/react"

interface ApplyPositionFormProps {
  onSubmit: (
    applicationText: string,
    positionId: string,
    priority: string
  ) => void
  openPositions: { id: string; role: string }[] // Change type depending on actual data structure of openPositions
}

export const ApplyPositionForm = forwardRef(
  (props: ApplyPositionFormProps, ref) => {
    const { onSubmit, openPositions } = props
    const [positionId, setPositionId] = useState<string>("")
    const [applicationText, setApplication] = useState<string>("")
    const [priority, setPriority] = useState<string>("")

    useImperativeHandle(ref, () => ({
      submitForm: () => handleFormSubmit(),
    }))
    const handleFormSubmit = () => {
      if (!positionId || !applicationText) {
        alert("Please fill in all required fields.")
        return
      }
      onSubmit(applicationText, positionId, priority)
    }

    return (
      <form style={{ font: "Poppins" }} onSubmit={(e) => e.preventDefault()}>
        <Flex direction="column" lineHeight="1.5" w="100%">
          <FormControl height={"91px"}>
            <FormLabel htmlFor="position">
              Select position <span style={{ color: "red" }}>*</span>
            </FormLabel>
            <Select
              id="position"
              value={positionId}
              style={{ borderRadius: "50px", backgroundColor: "#F8F9FA" }}
              onChange={(e) => setPositionId(e.target.value)}
            >
              <option value="">Select a position</option>
              {openPositions.map((pos) => (
                <option key={pos.id} value={pos.id}>
                  {pos.role}
                </option>
              ))}
            </Select>
          </FormControl>

          <FormControl height={"130px"}>
            <FormLabel htmlFor="application">
              Write your application <span style={{ color: "red" }}>*</span>
            </FormLabel>
            <Textarea
              id="application"
              value={applicationText}
              style={{ borderRadius: "20px", backgroundColor: "#F8F9FA" }}
              onChange={(e) => setApplication(e.target.value)}
              placeholder="Write your application"
            />
          </FormControl>

          <FormControl height={"130px"}>
            <FormLabel htmlFor="priority">
              Select priority <span style={{ color: "red" }}>*</span>
            </FormLabel>
            <Select
              id="priority"
              style={{ borderRadius: "50px", backgroundColor: "#F8F9FA" }}
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
            >
              <option value="">Select a priority</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </Select>
            <Text
              sx={{ fontSize: "xs", fontStyle: "italic" }}
              color={useColorModeValue("gray.600", "gray.400")}
            >
              Wish priority is only available when you have been assigned to a
              course/internship. Profile updates enhance your application
              chances.
            </Text>
          </FormControl>
        </Flex>
      </form>
    )
  }
)
