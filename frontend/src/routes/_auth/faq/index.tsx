import { createFileRoute } from '@tanstack/react-router'
import { faq } from "../../../pages/faq/faq"

export const Route = createFileRoute('/_auth/faq/')({
    component: faq,
})
