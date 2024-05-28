import { useEffect } from "react"

export const OpenApplications: React.FC = () => {
  useEffect(() => {
    console.log("Fetching open applications...")
  }, [])
  return <>OpenApplications</>
}
