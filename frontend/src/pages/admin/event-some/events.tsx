import { AdminLayout } from "@/layouts/admin"
import { AdminHeader } from "@/pages/admin/components/admin-header"
import { Flex } from "@chakra-ui/react"
import { useState } from "react"
import { CreateEventModal } from "./components/create-event-modal"
import { EventTable } from "./components/event-table"

export const Events = () => {
  const [openModal, setOpenModal] = useState(false)
  const [eventTableKey, setEventTableKey] = useState(0)
  const reloadEvents = () => {
    setEventTableKey((prev) => prev + 1)
  }

  return (
    <AdminLayout>
      <Flex direction="column" maxW="1540px">
        <AdminHeader
          title="Events"
          onButtonClick={() => setOpenModal(true)}
          buttonText="Create Event"
        />
        {openModal && (
          <CreateEventModal
            closeModal={setOpenModal}
            reloadEvents={reloadEvents}
          />
        )}
      </Flex>
      <Flex>
        <EventTable key={eventTableKey} />
      </Flex>
    </AdminLayout>
  )
}
