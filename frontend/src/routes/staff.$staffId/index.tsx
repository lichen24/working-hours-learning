import { createFileRoute } from '@tanstack/react-router'
import { fetchStaff } from "../../services/apiServices"
import Staff from '../../pages/staff/Staff'

export const Route = createFileRoute('/staff/$staffId/')({
    loader: async ({ params }) => await fetchStaff(params.staffId),
    component: Staff
})