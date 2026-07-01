import { ProjectSurveyResultModel } from "core-model";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { InputEditing } from "web-components";


interface IProps {
  isUpdate?: boolean;
  data?: ProjectSurveyResultModel;
}

export const ContentResultSurveyByInccesible = observer(({ isUpdate, data }: IProps) => {
  const [t, i18n, ready] = useTranslation('real_estate', { keyPrefix: 'detail' });

  return (
    <>
      <div className="flex items-center gap-2 text-md">
        <span className="flex-none w-[60px] text-end">{t('reason')}:</span>
        <InputEditing
          placeholder={t('enter_reason')!}
          value={data?.reason}
          onChange={value => {
            if (data) {
              data.reason = value
            }
          }}
          disabled={!isUpdate}
        />
      </div>
    </>
  )
})
