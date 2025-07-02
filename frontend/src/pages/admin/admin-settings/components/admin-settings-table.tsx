import { AdminTable } from "../../components/admin-table"
import { AdminTableContent } from "./admin-table-content"
import { AdminTableControls } from "./admin-table-controls"

export enum Tabs {
  USER_MANAGEMENT = "User Management",
  ROLES = "Roles",
  SKILLS = "Skills",
}

interface Props {
  setActiveTab: (tab: Tabs) => void
  activeTab: Tabs
}

export const AdminSettingsTable = ({ setActiveTab, activeTab }: Props) => {
  const headers =
    activeTab === Tabs.USER_MANAGEMENT
      ? [
          { title: "No" },
          { title: "Name", icon: true },
          { title: "User Group" },
          { title: "Action" },
        ]
      : activeTab === Tabs.ROLES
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
      contents={<AdminTableContent activeTab={activeTab} />}
      controls={
        <AdminTableControls dataType={activeTab} setDataType={setActiveTab} />
      }
    />
  )
}
