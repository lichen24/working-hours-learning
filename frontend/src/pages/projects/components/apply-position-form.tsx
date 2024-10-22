import React, { useState, forwardRef, useImperativeHandle } from "react"

import {
  //Button,
  Flex,
  FormControl,
  FormLabel,
  Select,
  Text,
  Textarea,
  useColorModeValue,
} from "@chakra-ui/react"

interface ApplyPositionFormProps {
  onSubmitMessage: (message: string) => void
}

export const ApplyPositionForm = forwardRef<any, ApplyPositionFormProps>(
  ({ onSubmitMessage }, ref) => {
    const [position, setPosition] = useState("")
    const [application, setApplication] = useState("")
    const [priority, setPriority] = useState("")

    // Đặt handleSubmit là một hàm async
    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
      event.preventDefault()

      // Có thể sử dụng await ở đây nếu cần
      await new Promise((resolve) => setTimeout(resolve, 1000)) // Giả lập thời gian chờ cho ví dụ

      onSubmitMessage("Form submitted successfully!")
      // Xử lý gửi form ở đây
      console.log("Position:", position)
      console.log("Application:", application)
      console.log("Priority:", priority)
    }
    useImperativeHandle(ref, () => ({
      submitForm() {
        const form = document.querySelector("form")
        if (form) {
          form.dispatchEvent(new Event("submit", { cancelable: true }))
        }
      },
    }))

    return (
      <form style={{ font: "Poppins" }} onSubmit={handleSubmit}>
        <Flex direction="column" lineHeight="1.5">
          <FormControl height={"91px"}>
            <FormLabel htmlFor="position">
              Select position <span style={{ color: "red" }}>*</span>
            </FormLabel>
            <Select
              id="position"
              value={position}
              style={{ borderRadius: "50px", backgroundColor: "#F8F9FA" }}
              onChange={(e) => setPosition(e.target.value)}
            >
              <option value="">Select a position</option>
              <option value="position1">Backend Developer</option>
              <option value="position2">UI/UX Designer</option>
              <option value="position3">Frontend Developer</option>
              <option value="position4">Project Manager</option>
            </Select>
          </FormControl>
          <FormControl height={"130px"}>
            <FormLabel htmlFor="application">
              Write your application <span style={{ color: "red" }}>*</span>
            </FormLabel>
            <Textarea
              id="application"
              value={application}
              style={{ borderRadius: "20px", backgroundColor: "#F8F9FA" }}
              onChange={(e) => setApplication(e.target.value)}
              placeholder="Write your application"
            />
          </FormControl>
          <FormControl height={"130px"}>
            <FormLabel htmlFor="priority">
              Select wish priority <span style={{ color: "red" }}>*</span>
            </FormLabel>
            <Select
              id="priority"
              style={{ borderRadius: "50px", backgroundColor: "#F8F9FA" }}
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
            >
              <option value="">Select a priority</option>
              <option value="high">High</option>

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
