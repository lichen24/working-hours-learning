import {
  Button,
  Divider,
  Flex,
  Heading,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalOverlay,
  useMediaQuery,
} from "@chakra-ui/react"

interface Props {
  closeModal: (value: boolean) => void
  h?: string
  w?: string
  minW?: string
  size?: string
  centerModal?: boolean
  heading: string
  headingColor?: string
  centerHeading?: boolean
  centerContent?: boolean
  modalContent: React.ReactNode
  mb?: string // Adjust gap between modal content and bottom divider
  px?: string // Adjust empty space on the sides of the modal
  bottomDivider?: boolean
  deleteButton?: boolean
  onSave?: () => void
  onDelete?: () => void
  contentGap?: string // Gap between modal content items
  isDisabled?: boolean // For disabling save button
  isLoading?: boolean
}

export const AdminModal = ({
  closeModal,
  h = "fit-content",
  w,
  minW,
  size,
  centerModal = true,
  heading,
  headingColor = "firma.text",
  centerHeading,
  centerContent,
  modalContent,
  mb = "5%",
  px = "2%",
  bottomDivider = true,
  deleteButton,
  onSave = () => {},
  onDelete = () => {},
  contentGap = "1.5rem",
  isDisabled,
  isLoading,
}: Props) => {
  const [isBigScreen] = useMediaQuery("(min-width: 1920px)")
  return (
    <Modal
      isOpen={true}
      size={size ? size : isBigScreen ? "3xl" : "2xl"}
      onClose={() => closeModal(false)}
      isCentered={centerModal}
    >
      <ModalOverlay bg="blackAlpha.600" />
      <ModalContent
        borderRadius="none"
        w={w}
        minW={minW}
        minH={h}
        p="1%"
        px={px}
      >
        <ModalHeader mt="5%">
          <ModalCloseButton
            mr="2%"
            mt="2%"
            bg="firma.red"
            border="0"
            color="white"
            size="md"
            _hover={{ boxShadow: "0 1px 5px #EA3C3C" }}
            _focus={{ bg: "#EA3C3C" }}
          />
          <Heading
            fontSize="3xl"
            color={headingColor}
            textAlign={centerHeading ? "center" : "left"}
          >
            {heading}
          </Heading>
          <Divider mt="3%" />
        </ModalHeader>

        <ModalBody
          display={centerContent ? "flex" : "block"}
          justifyContent={centerContent ? "center" : "flex-start"}
          alignItems={centerContent ? "center" : "flex-start"}
          py={centerContent ? "2%" : "0"}
        >
          <Flex
            gap={contentGap}
            mb={centerContent ? "0" : mb}
            flexDirection="column"
          >
            {modalContent}
          </Flex>
        </ModalBody>

        <ModalFooter justifyContent="center" flexDirection="column">
          {bottomDivider && <Divider />}
          <Flex
            mt="2%"
            w={deleteButton ? "55%" : "40%"}
            alignItems="center"
            gap="0.5rem"
          >
            <Button
              w="100%"
              maxH="100%"
              px="15%"
              py={deleteButton ? "6%" : "10%"}
              onClick={onSave}
              isDisabled={isDisabled}
              isLoading={isLoading}
            >
              Save
            </Button>
            {deleteButton && (
              <Button
                variant="red"
                w="100%"
                maxH="100%"
                px="15%"
                py="6%"
                onClick={onDelete}
              >
                Delete
              </Button>
            )}
            <Button
              w="100%"
              px="15%"
              py={deleteButton ? "6%" : "10%"}
              variant="white"
              onClick={() => closeModal(false)}
            >
              Cancel
            </Button>
          </Flex>
        </ModalFooter>
      </ModalContent>
    </Modal>
  )
}
