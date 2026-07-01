import { ProjectSurveyResultModel } from "core-model";
import { CONTENT_RESULT_SURVEY_INVESTOR_GOAL, CONTENT_RESULT_SURVEY_RENTAL_FORM } from "core-server";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { CheckBox } from "web-components";


interface IProps {
  isUpdate?: boolean;
  data?: ProjectSurveyResultModel;
}

export const ContentResultSurveyBySuccess = observer(({ isUpdate, data }: IProps) => {
  const [t, i18n, ready] = useTranslation('real_estate', { keyPrefix: 'detail' });

  console.log("DATAAA", data)

  const dataInvestmentGoals = [
    { value: CONTENT_RESULT_SURVEY_INVESTOR_GOAL.SELL, label: t('sell') },
    { value: CONTENT_RESULT_SURVEY_INVESTOR_GOAL.RENT_FOR_RENT, label: t('rent_for_rent') },
    { value: CONTENT_RESULT_SURVEY_INVESTOR_GOAL.OPERATE_MINING_YOURSELF, label: t('operate_mining_yourself') },
    { value: CONTENT_RESULT_SURVEY_INVESTOR_GOAL.RENTAL_FRANCHISE, label: t('rental_franchise') },
    { value: CONTENT_RESULT_SURVEY_INVESTOR_GOAL.EXPLOIT_FRANCHISE, label: t('exploit_franchise') },
  ]

  const dataRentForm = [
    { value: CONTENT_RESULT_SURVEY_RENTAL_FORM.WHOLESALE_RENTAL, label: t('wholesale_rental') },
    { value: CONTENT_RESULT_SURVEY_RENTAL_FORM.RETAIL_RENTAL, label: t('retail_rental') },
    { value: CONTENT_RESULT_SURVEY_RENTAL_FORM.FOR_SALE, label: t('for_sale') },
  ]
  return (
    <>
      <div className="flex gap-1 items-center">
        <span>{t('investment_goals')}:</span>
        <div className="flex items-center gap-3">
          {dataInvestmentGoals?.map(item => (
            <CheckBox
              label={item?.label}
              size="md"
              checked={data?.wishes_purpose?.includes(item?.value)}
              onChange={() => {
                if (data?.wishes_purpose?.includes(item?.value)) {
                  data!.wishes_purpose = data?.wishes_purpose?.filter(it => it !== item?.value)
                } else {
                  data!.wishes_purpose = [...data?.wishes_purpose || [], item?.value]
                }
              }}
              primary
              disabled={!isUpdate}
            />
          ))}
        </div>
      </div>
      <div className="flex gap-1 items-center">
        <span>{t('rental_form')}:</span>
        <div className="flex items-center gap-3">
          {dataRentForm?.map(item => (
            <CheckBox
              label={item?.label}
              size="md"
              checked={data?.rental_purpose?.includes(item?.value)}
              onChange={() => {
                if (data?.rental_purpose?.includes(item?.value)) {
                  data!.rental_purpose = data?.rental_purpose?.filter(it => it !== item?.value)
                } else {
                  data!.rental_purpose = [...data?.rental_purpose || [], item?.value]
                }
              }}
              primary
              disabled={!isUpdate}
            />
          ))}
        </div>
      </div>
    </>
  )
})
