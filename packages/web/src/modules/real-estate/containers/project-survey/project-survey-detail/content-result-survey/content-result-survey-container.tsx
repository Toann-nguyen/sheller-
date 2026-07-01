import { ProjectSurveyResultModel } from "core-model";
import { PROJECT_SURVEY_STATUS } from "core-server";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { ContentResultSurveyByInccesible } from "src/modules/real-estate/containers/project-survey/project-survey-detail/content-result-survey/content-result-survey-by-inccessible";
import { ContentResultSurveyByReschedule } from "src/modules/real-estate/containers/project-survey/project-survey-detail/content-result-survey/content-result-survey-by-reschedule";
import { ContentResultSurveyBySuccess } from "src/modules/real-estate/containers/project-survey/project-survey-detail/content-result-survey/content-result-survey-by-success";
import { RadioGroup2 } from "web-components";

interface IProps {
  isUpdate?: boolean;
  data?: ProjectSurveyResultModel;
}

export const ContentResultSurveyContainer = observer(({ isUpdate, data }: IProps) => {
  const [t, i18n, ready] = useTranslation('real_estate', { keyPrefix: 'detail' });

  const dataGroupRadio = [
    { value: PROJECT_SURVEY_STATUS.SUCCESS, label: t("survey_successful") },
    { value: PROJECT_SURVEY_STATUS.INACCESSIBLE, label: t("inaccessible") },
    { value: PROJECT_SURVEY_STATUS.REFUSE, label: t("refuse_survey") },
    { value: PROJECT_SURVEY_STATUS.RENEW, label: t("reschedule_survey") },
    { value: PROJECT_SURVEY_STATUS.OTHER, label: t("other") },
  ]

  const renderContentByStatus = (status?: PROJECT_SURVEY_STATUS) => {
    switch (status) {
      case PROJECT_SURVEY_STATUS.SUCCESS:
        return <ContentResultSurveyBySuccess data={data} isUpdate={isUpdate} />
      case PROJECT_SURVEY_STATUS.INACCESSIBLE:
        return <ContentResultSurveyByInccesible data={data} isUpdate={isUpdate} />
      case PROJECT_SURVEY_STATUS.REFUSE:
        return <ContentResultSurveyByInccesible data={data} isUpdate={isUpdate} />
      case PROJECT_SURVEY_STATUS.RENEW:
        return <ContentResultSurveyByReschedule data={data} isUpdate={isUpdate} />
      case PROJECT_SURVEY_STATUS.OTHER:
        return <ContentResultSurveyByInccesible data={data} isUpdate={isUpdate} />
      default:
        return <ContentResultSurveyBySuccess data={data} isUpdate={isUpdate} />

    }

  }
  return <div className="flex flex-col gap-1 text-lmd text-gray-700 px-3">
    <span className="text-llg text-gray-900 font-medium">{t("survey_content_and_results")}</span>
    <div className="flex gap-1 items-center">
      <span>{t('status')}:</span>
      <RadioGroup2
        value={data?.status}
        data={dataGroupRadio}
        size="medium"
        onChange={(value) => data!.status = value}
        className="px-1"
        primary
        disabled={!isUpdate}
      />
    </div>
    {renderContentByStatus(data?.status)}
  </div>
})
