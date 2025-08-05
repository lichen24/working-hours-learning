import { ErrorMessage } from "@/components/error-message"
import { toastBaseConfig } from "@/config/toast"
import { ConfirmationModal } from "@/pages/admin/components/confirmation-modal"
import { studentProfileAPI } from "@/services/API/student-profile"
import { useToast } from "@chakra-ui/react"
import { AxiosError } from "axios"
import { useState } from "react"

interface Props {
  closeModal: () => void
  selectedStudents?: string[]
  setSelectedStudents?: (students: string[]) => void
  setMarkStudentAs?: (value: string | null) => void
  studentId?: string
}

export const GraduateStudentsModal = ({
  closeModal,
  selectedStudents,
  setSelectedStudents,
  setMarkStudentAs,
  studentId,
}: Props) => {
  const toast = useToast()
  const isSingleStudent = studentId ? true : false
  const student = isSingleStudent ? [studentId!] : selectedStudents!
  const [openErrorModal, setOpenErrorModal] = useState(false)

  if (openErrorModal) {
    return (
      <ErrorMessage
        title="Unable to graduate students"
        description="You don’t have permission to graduate students"
        closeModal={() => setOpenErrorModal(false)}
        w="80%"
      />
    )
  }

  const markStudentsAsGraduate = async () => {
    try {
      await studentProfileAPI.updateGraduations({
        graduationDate: new Date(),
        users: student,
      })

      toast({
        ...toastBaseConfig,
        title: "Student/s marked as graduate",
        description: "Selected student/s have been marked as graduate",
        status: "success",
      })
      if (!isSingleStudent) {
        setSelectedStudents!([])
        setMarkStudentAs!(null)
      }
      closeModal()
    } catch (error) {
      if (error instanceof AxiosError) {
        const errorCode = error.response?.status

        if (errorCode === 403) {
          setOpenErrorModal(true)
        }
      }
      console.error("Error graduating student/s: ", error)
    }
  }

  return (
    <ConfirmationModal
      closeModal={closeModal}
      onSave={markStudentsAsGraduate}
      title="Status Mark"
      action="mark selected student/s to graduate"
    />
  )
}
