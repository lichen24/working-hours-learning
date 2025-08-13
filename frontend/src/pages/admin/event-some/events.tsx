import { AdminLayout } from "@/layouts/admin"
import { AdminHeader } from "@/pages/admin/components/admin-header"
import { Button, Flex } from "@chakra-ui/react"
import { useState } from "react"
import { CreateEventModal } from "./components/create-event-modal"
import { CreateEventTypeModal } from "./components/create-event-type-modal"
import { EventTable } from "./components/event-table"

export const Events = () => {
  const [openEventModal, setOpenEventModal] = useState(false)
  const [openEventTypeModal, setOpenEventTypeModal] = useState(false)
  const [eventTableKey, setEventTableKey] = useState(0)
  const reloadEvents = () => {
    setEventTableKey((prev) => prev + 1)
  }

  return (
    <AdminLayout>
      <Flex alignItems="center" justifyContent="space-between" mb={4}>
        <AdminHeader
          title="Events"
        />
        <Flex gap={4}>
        <Button onClick={() => setOpenEventTypeModal(true)}>
          {openEventTypeModal && (
            <CreateEventTypeModal 
              closeModal={setOpenEventTypeModal} 
              reloadEvents={reloadEvents} />
          )}
          Create Event Type
        </Button>

        <Button onClick={() => setOpenEventModal(true)}>
          {openEventModal && (
            <CreateEventModal 
              closeModal={setOpenEventModal} 
              reloadEvents={reloadEvents} />
          )}
          Create Event
        </Button>

      </Flex>
      </Flex>
      <Flex>
        <EventTable key={eventTableKey} />
      </Flex>
    </AdminLayout>
  )
}
