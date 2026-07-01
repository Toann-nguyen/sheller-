import { useCreateProjectSurveyResultContext, useManagementProjectSurveyContext } from "core-modules";
import { PROJECT_SURVEY_STATUS, TAKE_PROJECT_SURVEY_STEP } from "core-server";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { hideLoading, showLoading } from "web-common";
import { ButtonBase, Toast } from "web-components";

export const FooterCreateTakeProjectSurvey = observer(() => {
  const [t] = useTranslation("real_estate", { keyPrefix: "list" })
  const { step, setStep, onCreate, onClear, onUpdate, data } = useCreateProjectSurveyResultContext()
  const { isCreateOrUpdate, setCreateOrUpdateTakeSurvey, setItemUpdate, onRefresh } = useManagementProjectSurveyContext()

  const onCreateSurveyResult = async () => {
    try {
      showLoading()
      if (data.status === PROJECT_SURVEY_STATUS.REFUSE ||
        data.status === PROJECT_SURVEY_STATUS.INACCESSIBLE ||
        data.status === PROJECT_SURVEY_STATUS.RENEW ||
        data.status === PROJECT_SURVEY_STATUS.OTHER
      ) {
        const rs = await onCreate();
        if (rs.status) {
          Toast(rs.message || "", "success")
          onClose()
        } else {
          Toast(rs.message || "", "error")
        }
      } else {
        if (step === TAKE_PROJECT_SURVEY_STEP.PROJECT_INFORMATION) {
          const rs = await onCreate();
          if (rs.status) {
            setStep(TAKE_PROJECT_SURVEY_STEP.LOCATION_FLOOR_MAP)
          } else {
            Toast(rs.message || "", "error")
          }
        }
        if (step === TAKE_PROJECT_SURVEY_STEP.LOCATION_FLOOR_MAP) {
          const rs = await onUpdate();
          if (rs.status) {
            setStep(TAKE_PROJECT_SURVEY_STEP.UTILITIES_SERVICE)
          } else {
            Toast(rs.message || "", "error")
          }
        }
        if (step === TAKE_PROJECT_SURVEY_STEP.UTILITIES_SERVICE) {
          const rs = await onUpdate();
          if (rs.status) {
            setStep(TAKE_PROJECT_SURVEY_STEP.DETAIL_INFORMATION)
          } else {
            Toast(rs.message || "", "error")
          }
        }
        if (step === TAKE_PROJECT_SURVEY_STEP.DETAIL_INFORMATION) {
          const rs = await onUpdate();
          if (rs.status) {
            Toast(rs.message || "", "success")
            onClose()
          } else {
            Toast(rs.message || "", "error")
          }
        }
      }
    } catch (error) {
      console.log(error)
    } finally {
      hideLoading()
    }
  }

  const onClose = () => {
    onClear()
    setStep(TAKE_PROJECT_SURVEY_STEP.PROJECT_INFORMATION)
    setCreateOrUpdateTakeSurvey(false)
    // onRefresh()
  }

  const renderButtonByStatus = () => {
    if (data.status === PROJECT_SURVEY_STATUS.REFUSE ||
      data.status === PROJECT_SURVEY_STATUS.INACCESSIBLE ||
      data.status === PROJECT_SURVEY_STATUS.RENEW ||
      data.status === PROJECT_SURVEY_STATUS.OTHER
    ) {
      return <ButtonBase
        label={t("complete") || ""}
        size='xs'
        onClick={() => { onCreateSurveyResult() }}
        template={"ActionBlue"}
        iconLeft='complete'
        className="rounded-sm"
      />
    }
    return <ButtonBase
      label={step === TAKE_PROJECT_SURVEY_STEP.DETAIL_INFORMATION ? t("complete")! : t("continue")!}
      size='xs'
      onClick={() => { onCreateSurveyResult() }}
      template={"ActionBlue"}
      iconLeft={step === TAKE_PROJECT_SURVEY_STEP.DETAIL_INFORMATION ? 'complete' : 'arrowright'}
      className="rounded-sm"
    />
  }


  return <div className="h-[52px] w-full px-3 flex items-center justify-end gap-2 bg-white border-y border-gray-100">
    <ButtonBase
      label={t('cancel') || ''}
      size='xs'
      onClick={() => onClose()}
      template='ActionBase'
      className="rounded-sm"
    />
    {renderButtonByStatus()}
  </div>
})
