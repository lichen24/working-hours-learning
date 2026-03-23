import {
  Box,
  Button,
  Divider,
  Flex,
  Heading,
  Img,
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
  closeToPrevious?: () => void
  closeToDefaultView?: () => void
  heading: string
  modalContent: React.ReactNode
  h?: string
  w?: string
  minW?: string
  size?: string
  centerModal?: boolean
  headingItem?: React.ReactNode
  headingColor?: string
  headingButton?: boolean
  headingButtonIcon?: string
  headingButtonIconAlt?: string
  handleHeadingButton?: () => void
  centerHeading?: boolean
  centerContent?: boolean
  mt?: string
  contentW?: string
  mb?: string // Adjust gap between modal content and bottom divider
  px?: string // Adjust empty space on the sides of the modal
  bottomDivider?: boolean
  singleButton?: boolean
  handleSingleButton?: () => void
  deleteButton?: boolean
  deleteButtonText?: string
  saveButtonText?: string
  saveButtonVariant?: string
  onSave?: () => void
  onDelete?: () => void
  contentGap?: string // Gap between modal content items
  isDisabled?: boolean // For disabling save button
  isLoading?: boolean
}

export const AdminModal = ({
  closeModal,
  closeToPrevious,
  closeToDefaultView,
  modalContent,
  heading,
  h = "fit-content",
  w,
  minW,
  size,
  centerModal = true,
  headingItem,
  headingColor = "firma.text",
  headingButton,
  headingButtonIcon,
  headingButtonIconAlt,
  handleHeadingButton = () => {},
  centerHeading,
  centerContent,
  contentW,
  mb = "5%",
  mt,
  px = "2%",
  bottomDivider = true,
  singleButton,
  handleSingleButton,
  deleteButton,
  deleteButtonText = "Delete",
  saveButtonVariant,
  saveButtonText = "Save",
  onSave = () => {},
  onDelete = () => {},
  contentGap = "1.5rem",
  isDisabled,
  isLoading,
}: Props) => {
  const [isBigScreen] = useMediaQuery("(min-width: 1920px)")

  const handleCloseToDefaultView = () => {
    if (closeToDefaultView) {
      closeToDefaultView()
      return
    }
    closeModal(false)
  }

  const handleCloseToPrevious = () => {
    if (closeToPrevious) {
      closeToPrevious()
      return
    }
    closeModal(false)
  }

  return (
    <Modal
      isOpen={true}
      size={size ? size : isBigScreen ? "3xl" : "2xl"}
      onClose={handleCloseToDefaultView}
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
        overflowY="auto"
      >
        <ModalHeader mt="5%">
          <ModalCloseButton
            onClick={handleCloseToDefaultView}
            mr="2%"
            mt="2%"
            bg="firma.red"
            border="0"
            color="white"
            size="md"
            _hover={{ boxShadow: "0 1px 5px #EA3C3C" }}
            _focus={{ bg: "#EA3C3C" }}
          />
          <Flex
            justify={
              centerHeading
                ? "center"
                : headingButton
                  ? "flex-start"
                  : "space-between"
            }
            w="100%"
            align="center"
            gap={headingButton ? "2%" : "0"}
          >
            <Heading
              fontSize="3xl"
              color={headingColor}
              textAlign={centerHeading ? "center" : "left"}
            >
              {heading}
            </Heading>

            {headingButton && (
              <Img
                src={headingButtonIcon}
                alt={headingButtonIconAlt}
                maxH="26px"
                maxW="26px"
                onClick={handleHeadingButton}
                cursor="pointer"
              />
            )}
            {headingItem && <Box pr="1rem">{headingItem}</Box>}
          </Flex>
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
            mt={mt}
            w={contentW}
          >
            {modalContent}
          </Flex>
        </ModalBody>

        <ModalFooter flexDirection="column" h="7rem">
          {bottomDivider && <Divider />}
          {singleButton ? (
            <Flex w="100%" justifyContent="flex-end" h="2rem">
              <Button px="5%" py="1.5rem" onClick={handleSingleButton}>
                Add to Project
              </Button>
            </Flex>
          ) : (
            <Flex
              mt="2%"
              w={deleteButton ? "55%" : "40%"}
              alignItems="center"
              gap="0.5rem"
              h="2.5rem"
            >
              <Button
                w="100%"
                maxH="100%"
                px="15%"
                py={deleteButton ? "6%" : "8%"}
                variant={saveButtonVariant}
                onClick={onSave}
                isDisabled={isDisabled}
                isLoading={isLoading}
              >
                {saveButtonText}
              </Button>
              {deleteButton && (
                <Button
                  w="100%"
                  maxH="100%"
                  px="15%"
                  py="6%"
                  onClick={onDelete}
                  isDisabled={isDisabled}
                  isLoading={isLoading}
                  variant="red"
                >
                  {deleteButtonText}
                </Button>
              )}
              <Button
                w="100%"
                px="15%"
                py={deleteButton ? "6%" : "8%"}
                variant="white"
                onClick={handleCloseToPrevious}
              >
                Cancel
              </Button>
            </Flex>
          )}
        </ModalFooter>
      </ModalContent>
    </Modal>
  )
}
