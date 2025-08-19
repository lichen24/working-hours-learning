import { ProjectStatus } from "@/types/project/enums"

export const projectStatusDropdownSetup = {
  [ProjectStatus.ONGOING]: { textColor: "#2F953F", text: "Ongoing" },
  [ProjectStatus.COMPLETED]: { textColor: "#8385A4", text: "Completed" },
  [ProjectStatus.UPCOMING]: { textColor: "#6473FF", text: "Upcoming" },
} as const
