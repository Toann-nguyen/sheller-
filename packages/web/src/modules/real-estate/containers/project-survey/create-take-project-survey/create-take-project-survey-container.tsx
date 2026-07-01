import { observer } from "mobx-react"
import { FooterCreateTakeProjectSurvey } from "src/modules/real-estate/components/project-survey/create-take-project-survey/footer"
import { HeaderCreateTakeProjectSurvey } from "src/modules/real-estate/components/project-survey/create-take-project-survey/header"
import { ContentTakeProjectSurveyContainer } from "./content"

export const CreateTakeProjectSurveyContainer = observer(() => {
  return <>
    <HeaderCreateTakeProjectSurvey />
    <ContentTakeProjectSurveyContainer />
    <FooterCreateTakeProjectSurvey />
  </>
})
