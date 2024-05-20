import { useEffect, useState } from "react"
import PageContainer from "../../components/PageContainer"
import { HeroImage } from "../../components/HeroImage"
import projectsPageHero from "../../assets/projectsPageHero.png"
import { SearchAndFilterElement } from "./components/SearchAndFilterElement"

function Projects() {
  const [sortingValues, setSortingValues] = useState<string[]>([])
  const [nameSearchValue, setNameSearchValue] = useState<string>("")

  useEffect(() => {
    console.log("Sorting values:", sortingValues)
  }, [sortingValues])

  useEffect(() => {
    console.log("Name search value:", nameSearchValue)
  }, [nameSearchValue])

  return (
    <PageContainer>
      <HeroImage img={projectsPageHero} />

      <SearchAndFilterElement
        sortingValues={sortingValues}
        setSortingValues={setSortingValues}
        setNameSearchValue={setNameSearchValue}
      />
    </PageContainer>
  )
}

export default Projects
