// delete-skill-modal.tsx
import React from "react";
import {
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalCloseButton,
  ModalFooter,
  Button,
  Divider,
  Box,
  Text,
  Heading,
} from "@chakra-ui/react";

interface DeleteSkillModalProps {
  isOpen: boolean;       
  onClose: () => void;   
}

export const DeleteSkillModal = ({ isOpen, onClose }: DeleteSkillModalProps) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} size="md">
      <ModalOverlay bg="blackAlpha.600" />
      <ModalContent borderRadius="none" maxW="680px" p="20px">
        <ModalHeader>
          <ModalCloseButton
            m="0px 0px 0 0"
            bg="#EA3C3C"
            border="0"
            color="white"
            _hover={{ boxShadow: "0 1px 5px #EA3C3C" }}
            _focus={{ bg: "#EA3C3C" }}
          />
          <Heading
            fontSize="30px"
            lineHeight="32px"
            color="#EA3C3C"
            textAlign="center"
            mt="15px"
          >
            Delete Skill
          </Heading>
          <Divider my="15px" />
        </ModalHeader>

        <ModalBody>
          <Text
            fontSize="24px"
            textAlign="center"
            mb="20px"
          >
            Are you sure you want to{" "}
            <Text as="span" color="#EA3C3C" fontWeight="bold">
              Delete
            </Text>{" "}
            this skill?
          </Text>
        </ModalBody>

        <ModalFooter justifyContent="center" flexDirection="column">
          <Divider />
          <Box mt="10px" display="flex" gap="20px" justifyContent="center">
            <Button
              w="120px"
              h="48px"
              colorScheme="blue"
              onClick={() => {
                // Currently does nothing.
                onClose();
              }}
            >
              Save
            </Button>
            <Button
              w="120px"
              h="48px"
              variant="outline"
              colorScheme="blue"
              onClick={onClose}
            >
              Cancel
            </Button>
          </Box>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
};
