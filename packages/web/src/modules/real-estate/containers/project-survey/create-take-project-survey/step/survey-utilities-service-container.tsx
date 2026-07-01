import { useCreateProjectSurveyResultContext, useManagementProjectSurveyContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { FeaturesProjectContainer } from "../../project-survey-detail/features-project-container";
import { LimitationProjectContainer } from "../../project-survey-detail/limitation-project-container";
import { ServiceProjectContainer } from "../../project-survey-detail/service-project-container";


export const SurveyUtilitiesServiceContainer = observer(() => {
    const [t, i18n, ready] = useTranslation('real_estate', { keyPrefix: 'detail' });
    const { data } = useCreateProjectSurveyResultContext()
    const { checkShowContent } = useManagementProjectSurveyContext()

    return (
        <div className="text-lmd text-gray-700 py-3 flex flex-col gap-5">
            <FeaturesProjectContainer isUpdate={true} data={data} checkShowContent={checkShowContent} />
            <LimitationProjectContainer isUpdate={true} data={data} checkShowContent={checkShowContent} />
            <ServiceProjectContainer isUpdate={true} data={data} checkShowContent={checkShowContent} />
        </div>
    )
});