import { createFileRoute } from '@tanstack/react-router'
import { fetchProfile } from "../../services/apiServices"
import Staff from '../../pages/staff/Staff'

export const Route = createFileRoute('/staff/$staffId/')({
    loader: async ({ params }) => await fetchProfile(params.staffId),
    component: Staff
})