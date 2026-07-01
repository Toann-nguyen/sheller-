import { useCreateProjectSurveyResultContext, useManagementProjectSurveyContext } from "core-modules"
import { TAKE_PROJECT_SURVEY_STEP } from "core-server"
import { observer } from "mobx-react"
import { useTranslation } from "react-i18next"
import { SurveyDetailInformationContainer } from "./step/survey-detail-information-container"
import { SurveyLocationFloorMap } from "./step/survey-location-floor-map"
import { SurveyProjectInformation } from "./step/survey-project-information"
import { SurveyProjectInformationNoData } from "./step/survey-project-information-no-data"
import { SurveyUtilitiesServiceContainer } from "./step/survey-utilities-service-container"

export const ContentTakeProjectSurveyContainer = observer(() => {
    const [t] = useTranslation("real_estate", { keyPrefix: "list" })
    const { step } = useCreateProjectSurveyResultContext()
    const { itemUpdate } = useManagementProjectSurveyContext()

    const renderStep = () => {
        switch (step) {
            case TAKE_PROJECT_SURVEY_STEP.PROJECT_INFORMATION:
                return itemUpdate ? <SurveyProjectInformation /> : <SurveyProjectInformationNoData />
            case TAKE_PROJECT_SURVEY_STEP.LOCATION_FLOOR_MAP:
                return <SurveyLocationFloorMap />
            case TAKE_PROJECT_SURVEY_STEP.UTILITIES_SERVICE:
                return <SurveyUtilitiesServiceContainer />
            case TAKE_PROJECT_SURVEY_STEP.DETAIL_INFORMATION:
                return <SurveyDetailInformationContainer />
            default:
                return <SurveyProjectInformation />
        }
    }

    return renderStep()
})
