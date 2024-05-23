import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/profile/$profileId')({
  component: () => <div>Hello /profile/$profileId!</div>
})