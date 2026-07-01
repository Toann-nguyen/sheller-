import { ProjectSurveyResultModel } from "core-model";
import { observer } from "mobx-react";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { DatePickerAnt } from "web-components";


interface IProps {
  isUpdate?: boolean;
  data?: ProjectSurveyResultModel;
}

export const ContentResultSurveyByReschedule = observer(({ isUpdate, data }: IProps) => {
  const [t, i18n, ready] = useTranslation('real_estate', { keyPrefix: 'detail' });

  return (
    <>
      <div className="flex items-center gap-2 text-md">
        <span className="flex-none w-[60px] text-end">{t('time')}:</span>
        <div className="w-[285px] border-b border-gray-100">
          <DatePickerAnt
            format="DD/MM/YYYY"
            placeholder={"dd/mm/yyyy"}
            className="p-0 w-full border-b border-gray-100"
            value={data?.survey_expected_date ? moment(data?.survey_expected_date) : undefined}
            onChange={(value) => {
              data!.survey_expected_date = moment(value)?.format("YYYY-MM-DD")?.toString()
            }}
            disableDate={"before"}
          />
        </div>
      </div>
    </>
  )
})
