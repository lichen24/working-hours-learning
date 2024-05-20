import { createRootRoute, Outlet } from "@tanstack/react-router"
import Navbar from "../components/navbar/Navbar"
import Footer from "../components/Footer"
import { TanStackRouterDevtools } from "@tanstack/router-devtools"

export const Route = createRootRoute({
  component: () => (
    <>
      <Navbar />
      <Outlet />
      <Footer />
      {/* Remove this before deployment */}
      <TanStackRouterDevtools />
    </>
  ),
})
