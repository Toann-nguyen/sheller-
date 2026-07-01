import { ProjectSurveyModel } from "core-model";
import { useCreateProjectSurveyResultContext } from "core-modules";
import { PROJECT_SURVEY_RESULT_TYPE } from "core-server";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { DropdownSelectProjectSurveyPlan } from "src/based/containers/dropdown-select-project-survey-plan";
import { InformationProjectSurveyDetail } from "src/modules/real-estate/components/project-survey/project-survey-detail/personal-information";
import { RadioGroup2 } from "web-components";
import { ContentResultSurveyContainer } from "../../project-survey-detail/content-result-survey/content-result-survey-container";
import { CreateTakeProjectSurveyInformationInPlan } from "../in-plan/create-take-project-survey-information";
import { CreateTakeProjectSurveyInformationOutPlan } from "../out-plan/create-take-project-survey-information";
import { ProjectInformationIOutPlan } from "../out-plan/project-information";


// Step 1 thực hiện khảo sát ở header
export const SurveyProjectInformationNoData = observer(() => {
    const [t, i18n, ready] = useTranslation('real_estate', { keyPrefix: 'detail' });
    const { data, onClear } = useCreateProjectSurveyResultContext()
    const [dataSurveyPlan, setDataSurveyPlan] = useState<ProjectSurveyModel>()

    const dataGroupRadio = [
        { value: PROJECT_SURVEY_RESULT_TYPE.IN_PLAN, label: t("in_plan") },
        { value: PROJECT_SURVEY_RESULT_TYPE.OUT_PLAN, label: t("no_plan") }
    ]


    const renderSurveyPlanByType = () => {
        if (data.type === PROJECT_SURVEY_RESULT_TYPE.IN_PLAN) {
            return (<div className="px-3">
                <DropdownSelectProjectSurveyPlan
                    value={dataSurveyPlan}
                    placeholder={t('select_plan')}
                    onSelect={(item: ProjectSurveyModel) => {
                        data.code = item.code
                        data.survey_plan_id = item.id
                        data.project_id = item.project_id
                        data.project = item.project
                        setDataSurveyPlan(item)
                    }}
                />
            </div>)
        }

        if (data.type === PROJECT_SURVEY_RESULT_TYPE.OUT_PLAN) {
            return (<div className="ml-[36px] mt-[42px] w-[261px] h-[64px] flex-none flex items-center justify-center px-3 py-2.5 gap-1 bg-gray-50 rounded-sm text-llg text-gray-900 font-medium">
                {data.code}
            </div>)
        }
        return null
    }

    const renderInformationPlanByType = () => {
        if (data.type === PROJECT_SURVEY_RESULT_TYPE.IN_PLAN) {
            return (<CreateTakeProjectSurveyInformationInPlan data={data} dataSurveyPlan={dataSurveyPlan} />)
        }
        if (data.type === PROJECT_SURVEY_RESULT_TYPE.OUT_PLAN) {
            return (<CreateTakeProjectSurveyInformationOutPlan data={data} />)
        }
        return null
    }

    const renderProjectInformationByType = () => {
        if (data.type === PROJECT_SURVEY_RESULT_TYPE.IN_PLAN) {
            return (<InformationProjectSurveyDetail data={data?.project} />)
        }
        if (data.type === PROJECT_SURVEY_RESULT_TYPE.OUT_PLAN) {
            return (<ProjectInformationIOutPlan data={data} />)
        }
        return null
    }


    return (
        <div className="h-auto text-md text-gray-700">
            <div className="grid grid-cols-3 border-b border-gray-100">
                <div className="flex flex-col gap-1">
                    <span className="text-gray-900 font-medium px-3 pt-2.5 text-llg">{t("survey_plans")}</span>
                    <RadioGroup2
                        value={data.type}
                        data={dataGroupRadio}
                        size="medium"
                        onChange={(value) => {
                            data.project_id = undefined;
                            data.project = undefined;
                            setDataSurveyPlan(undefined);
                            data.type = value;
                        }}
                        className="px-1"
                        primary
                    />

                    {renderSurveyPlanByType()}
                </div>
                {renderInformationPlanByType()}
            </div>
            {renderProjectInformationByType()}
            <div className="pt-5 pb-4">
                <ContentResultSurveyContainer data={data} isUpdate={true} />
            </div>
        </div>
    )
});