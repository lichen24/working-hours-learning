import { createRootRoute, Outlet } from "@tanstack/react-router"
import Navbar from "../components/navbar/Navbar"
import Footer from "../components/Footer"

export const Route = createRootRoute({
  component: () => (
    <>
      <Navbar />
      <Outlet />
      <Footer />
    </>
  ),
})
