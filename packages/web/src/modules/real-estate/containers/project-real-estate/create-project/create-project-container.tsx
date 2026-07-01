import { observer } from "mobx-react"
import { FooterCreateProjectRealEstate } from "src/modules/real-estate/components/project-real-estate/create-project/footer-create-project"
import { HeaderCreateProjectRealEstate } from "src/modules/real-estate/components/project-real-estate/create-project/header"
import { ContentCreateProjectContainer } from "src/modules/real-estate/containers/project-real-estate/create-project/content"

export const CreateProjectRealEstateContainer = observer(() => {
  return <div className="w-full h-full">
    <HeaderCreateProjectRealEstate />
    <ContentCreateProjectContainer />
    <FooterCreateProjectRealEstate />
  </div>
})
