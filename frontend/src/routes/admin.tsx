import { Outlet, createFileRoute } from "@tanstack/react-router"

const AdminLayout = () => {
  return (
    <div>
      <Outlet />
    </div>
  )
}

export const Route = createFileRoute("/admin")({
  component: AdminLayout,
})
