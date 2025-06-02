import { AdminTable } from "../../components/admin-table"
import { useState } from "react"
import { AdminTableContent } from "./admin-table-content"
import { AdminTableControls } from "./admin-table-controls"

// Define the prop types for AdminSettingsTable
interface Props {
  setActiveTab: (tab: string) => void
  activeTab: string
}

export const AdminSettingsTable = ({ setActiveTab, activeTab }: Props) => {
  // Define headers based on activeTab
  const headers =
    activeTab === "User Management"
      ? [
          { title: "No" },
          { title: "Name", icon: true },
          { title: "User Group" },
          { title: "Action" },
        ]
      : activeTab === "Roles"
        ? [
            { title: "No" },
            { title: "Name", icon: true },
            { title: "Skills" },
            { title: "Action" },
          ]
        : [
            { title: "No" },
            { title: "Name", icon: true },
            { title: "Skill Type" },
            { title: "Action" },
          ]

  return (
    <AdminTable
      headers={headers}
      contents={<AdminTableContent dataType={activeTab} />}
      controls={
        <AdminTableControls dataType={activeTab} setDataType={setActiveTab} />
      }
    />
  )
}
