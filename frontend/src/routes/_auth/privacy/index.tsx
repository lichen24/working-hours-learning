import { createFileRoute } from '@tanstack/react-router'
import { privacy } from "../../../pages/privacy/privacy"

export const Route = createFileRoute('/_auth/privacy/')({
    component: privacy,
})
