import { toastBaseConfig } from "@/config/toast"
import { applicationAPI } from "@/services/API/application"
import type { OpenPositionOnProject } from "@/types/project/response"
import { displayErrorToast } from "@/utils/toast-manager"
import {
  Flex,
  FormControl,
  FormLabel,
  Select,
  Text,
  Textarea,
  useColorModeValue,
  useToast,
} from "@chakra-ui/react"
import { forwardRef, useImperativeHandle, useState } from "react"

interface Props {
  openPositions: OpenPositionOnProject[]
  closeModal: () => void
}

export const ApplyPositionForm = forwardRef(
  ({ openPositions, closeModal }: Props, ref) => {
    const toast = useToast()

    const [positionId, setPositionId] = useState<string>("")
    const [applicationText, setApplication] = useState<string>("")
    const [priority, setPriority] = useState<string>("")

    // Exposes the submitForm function to parent component via ref
    useImperativeHandle(ref, () => ({
      submitForm: () => handleFormSubmit(),
    }))

    const handleFormSubmit = async () => {
      if (!positionId || !applicationText) {
        toast({
          ...toastBaseConfig.error,
          title: "Incomplete form",
          description: "Please fill out all fields before submitting",
        })
        return
      }

      const data = {
        openPositionId: positionId,
        body: applicationText,
        priority: priority === "First" ? 2 : priority === "Second" ? 1 : 0,
      }

      try {
        await applicationAPI.create(data)

        toast({
          ...toastBaseConfig.success,
          title: "Application created",
          description: "The application was created successfully",
        })

        closeModal()
      } catch (error) {
        if (priority) {
          displayErrorToast(error, null, {
            title: "Priority unavailable",
            description:
              "This priority is already taken, please choose a different one",
          })
        } else displayErrorToast(error, null)
      }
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
              maxLength={2000}
            />
            <Text
              sx={{ fontSize: "xs", fontStyle: "italic" }}
              color={useColorModeValue("gray.600", "gray.400")}
              paddingLeft={"0.5vw"}
            >
              {`Characters left: ${2000 - applicationText.length}`}
            </Text>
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
              <option value="First">First</option>
              <option value="Second">Second</option>
              <option value="Third">Third</option>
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

ApplyPositionForm.displayName = "ApplyPositionForm"
