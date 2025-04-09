import { Button, Box, Flex, Heading } from "@chakra-ui/react"
import { useState } from "react"
import { AdminPanelContainer } from "../components/adminpanel-container"
import { CreateEventModal } from "./components/create-event-modal"
import { EventTable } from "./components/event-table"
import { AdminLayout } from "@/Layouts/admin"

export const Events = () => {
  const [openModal, setOpenModal] = useState(false)

  return (
    <AdminPanelContainer>
      <AdminLayout>
        <Flex direction="column" maxW="1540px">
          <Flex justifyContent="space-between">
            <Heading p="7"> Events </Heading>
            <Button
              w="200px"
              h="50px"
              my="5"
              onClick={() => setOpenModal(true)}
            >
              Create Event
            </Button>
            {openModal && <CreateEventModal closeModal={setOpenModal} />}
          </Flex>
          <Flex>
            <EventTable />
          </Flex>
        </Flex>
      </AdminLayout>
    </AdminPanelContainer>
  )
}
