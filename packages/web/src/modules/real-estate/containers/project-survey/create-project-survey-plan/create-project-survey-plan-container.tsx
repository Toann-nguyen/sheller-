import { observer } from "mobx-react"
import { FooterCreateProjectSurveyPlan } from "src/modules/real-estate/components/project-survey/create-project-survey-plan/footer"
import { HeaderCreateProjectSurveyPlan } from "src/modules/real-estate/components/project-survey/create-project-survey-plan/header"
import { ContentProjectSurveyPlanContainer } from "src/modules/real-estate/containers/project-survey/create-project-survey-plan/content"

export const CreateProjectSurveyPlanContainer = observer(() => {
  return <div>
    <HeaderCreateProjectSurveyPlan />
    <ContentProjectSurveyPlanContainer />
    <FooterCreateProjectSurveyPlan />
  </div>
})
