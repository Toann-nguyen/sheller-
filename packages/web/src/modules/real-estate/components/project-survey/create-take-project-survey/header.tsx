import { useCreateProjectSurveyResultContext } from "core-modules"
import { useTranslation } from "react-i18next"
import { ButtonBase } from "web-components"
import { StepTrackbarCreateTakeProjectSurvey } from "./step-trackbar-create-take-project-survey"

export const HeaderCreateTakeProjectSurvey = () => {
  const [t] = useTranslation("real_estate", { keyPrefix: "list" })
  const { step } = useCreateProjectSurveyResultContext()
  return <div className="h-12 flex items-center justify-between px-3 text-llg font-medium text-gray-900 border-b border-gray-100">
    <span>{t('project')}/{t('survey')}/{t('carry_out_surveys')}</span>
    <div className="flex items-center gap-3">
      <StepTrackbarCreateTakeProjectSurvey step={step} />
      <ButtonBase
        label={t("print_the_survey_form")!}
        size="xs"
        template="ActionBlueOutline"
        className="rounded-sm"
      />
    </div>
  </div>
}
