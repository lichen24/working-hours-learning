import { Outlet } from "@tanstack/react-router"
import { Navbar } from "../components/navbar/navbar"
import { Footer } from "../components/footer"

export const StudentLayout = () => {
  return (
    <>
      <Navbar />
      <Outlet />
      <Footer />
    </>
  )
}
