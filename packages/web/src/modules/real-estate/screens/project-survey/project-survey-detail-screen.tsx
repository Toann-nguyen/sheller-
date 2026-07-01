import { CreateProjectSurveyProvider, ProjectSurveyDetailProvider } from "core-modules";
import { observer } from "mobx-react";
import { useParams } from "react-router-dom";
import { ProjectSurveyDetailContainer } from "src/modules/real-estate/containers/project-survey/project-survey-detail/project-survey-detail-container";

export const ProjectSurveyDetailScreen = observer(() => {
  const { id } = useParams()
  return (
    <ProjectSurveyDetailProvider id={Number(id)}>
      <CreateProjectSurveyProvider>
        <ProjectSurveyDetailContainer />
      </CreateProjectSurveyProvider>
    </ProjectSurveyDetailProvider>
  )
})

