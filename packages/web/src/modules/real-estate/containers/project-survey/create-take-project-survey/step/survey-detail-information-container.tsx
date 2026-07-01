import { useCreateProjectSurveyResultContext, useManagementProjectSurveyContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { DetailInformationProject } from "src/modules/real-estate/components/project-survey/project-survey-detail/detail-information-project";


export const SurveyDetailInformationContainer = observer(() => {
    const [t, i18n, ready] = useTranslation('real_estate', { keyPrefix: 'detail' });
    const { data } = useCreateProjectSurveyResultContext()
    const { checkShowContent } = useManagementProjectSurveyContext()

    return (
        <div className="text-lmd text-gray-700 py-3 flex flex-col gap-5">
            <DetailInformationProject
                data={data.detail}
                checkShowContent={checkShowContent}
            />
        </div>
    )
});