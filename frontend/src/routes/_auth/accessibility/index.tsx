import { createFileRoute } from '@tanstack/react-router'
import { accessibility } from "../../../pages/accessibility/accessibility"

export const Route = createFileRoute('/_auth/accessibility/')({
    component: accessibility,
})
