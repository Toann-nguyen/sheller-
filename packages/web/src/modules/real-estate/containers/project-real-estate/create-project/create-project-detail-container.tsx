import { observer } from "mobx-react"
import { useState } from "react"
import { FooterCreateProjectDetail } from "src/modules/real-estate/components/project-real-estate/create-project/footer-create-project-detail"
import { HeaderCreateProjectRealEstate } from "src/modules/real-estate/components/project-real-estate/create-project/header"
import { ContentCreateProjectDetailContainer } from "src/modules/real-estate/containers/project-real-estate/create-project/content-create-project-detail"

export const CreateProjectDetailRealEstateContainer = observer(() => {
  const [step, setStep] = useState(1)

  return <div className="w-full h-full">
    <HeaderCreateProjectRealEstate />
    <ContentCreateProjectDetailContainer step={step} setStep={setStep}/>
    <FooterCreateProjectDetail step={step} setStep={setStep}/>
  </div>
})
