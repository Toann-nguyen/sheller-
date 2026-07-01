import { getColorFromId } from "core-common";
import { ProjectSurveyResultModel } from "core-model";
import { PROJECT_SURVEY_RESULT_TYPE } from "core-server";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { v4 } from "uuid";
import { RadioGroup2 } from "web-components";

interface IProps {
  data?: ProjectSurveyResultModel;
}
export const SurveyPlansInformationDetail = ({ data }: IProps) => {
  const [t, i18n, ready] = useTranslation('real_estate', { keyPrefix: 'detail' });

  const dataGroupRadio = [
    { value: PROJECT_SURVEY_RESULT_TYPE.IN_PLAN, label: t("in_plan") },
    { value: PROJECT_SURVEY_RESULT_TYPE.OUT_PLAN, label: t("no_plan") }
  ]

  return <div className="grid grid-cols-3 text-lmd text-gray-700 gap-3">
    <div className="flex flex-col gap-1">
      <span className="text-gray-900 font-medium px-3 pt-2.5 text-llg">{t("survey_plans")}</span>
      <RadioGroup2
        value={data?.type}
        data={dataGroupRadio}
        size="medium"
        className="px-1"
      />
      <div className="ml-[34px] w-[261px] flex-none flex flex-col px-3 py-2.5 gap-2 bg-gray-50 rounded-sm">
        <span>{t('plan')}: <span className="text-llg text-gray-900 font-medium">{data?.code || t('no_information')}</span></span>
        <span>{t('expected_implementation')}: {data?.survey_expected_date ? moment(data?.survey_expected_date).format("DD/MM/YYYY") : t('no_information')}</span>
      </div>
    </div>
    <div className="w-full flex flex-col gap-1 p-3">
      <span className="text-gray-900 font-medium mb-1 text-llg">{t("expected_survey")}:</span>
      <div className="flex flex-col gap-1 mt-1">
        <span className="min-w-[62px] flex-none text-start">{t("perform")}:</span>
        {data?.survey_performer_infors?.map((performer, idx) => (
          <div key={idx} className="h-[59px] flex items-center justify-between gap-2 group2 border-b border-gray-100 text-lmd text-gray-700">
            <div className="flex items-center gap-2">
              <div style={{ background: getColorFromId(performer?.user_id || Number(v4())) }}
                className="w-10 h-10 text-[28px] leading-[36px] font-medium rounded-full flex flex-row items-center justify-center text-white"
              >
                {performer?.fullname?.charAt(0)?.toUpperCase()}
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-medium">{performer?.fullname}</span>
                <span className="text-gray-500">{performer?.phone_number || t('no_information_phone_number')}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="flex flex-col gap-1 mt-1">
        <span className="min-w-[62px] flex-none text-start">{t("support")}:</span>
        {data?.survey_support_infors?.map((sup, idx) => (
          <div key={idx} className="h-[59px] flex items-center justify-between gap-2 group2 border-b border-gray-100 text-lmd text-gray-700">
            <div className="flex items-center gap-2">
              <div style={{ background: getColorFromId(sup?.customer_id || sup?.lead_id || Number(v4())) }}
                className="w-10 h-10 text-[28px] leading-[36px] font-medium rounded-full flex flex-row items-center justify-center text-white"
              >
                {sup?.fullname?.charAt(0)?.toUpperCase()}
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-medium">{sup?.fullname}</span>
                <span className="text-gray-500">{sup?.phone_number || t('no_information_phone_number')}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="flex flex-col gap-1 mt-1">
        <span className="min-w-[62px] flex-none">{t("note")}: </span>
        <textarea
          className="h-20 outline-none border border-gray-100 rounded-sm py-2.5 px-3"
          value={data?.note || String(t('no_information'))}
          readOnly
        />
      </div>
    </div>
    <div className="w-full flex flex-col gap-1 p-3">
      <span className="text-gray-900 font-medium mb-1 text-llg">{t("actual_survey")}:</span>
      <div className="flex flex-col gap-1 mt-1">
        <span className="min-w-[62px] flex-none text-start">{t("perform")}:</span>
        {data?.survey_performer_infors?.map((performer, idx) => (
          <div key={idx} className="h-[59px] flex items-center justify-between gap-2 group2 border-b border-gray-100 text-lmd text-gray-700">
            <div className="flex items-center gap-2">
              <div style={{ background: getColorFromId(performer?.user_id || Number(v4())) }}
                className="w-10 h-10 text-[28px] leading-[36px] font-medium rounded-full flex flex-row items-center justify-center text-white"
              >
                {performer?.fullname?.charAt(0)?.toUpperCase()}
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-medium">{performer?.fullname}</span>
                <span className="text-gray-500">{performer?.phone_number || t('no_information_phone_number')}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="flex flex-col gap-1 mt-1">
        <span className="min-w-[62px] flex-none text-start">{t("support")}:</span>
        {data?.survey_support_infors?.map((sup, idx) => (
          <div key={idx} className="h-[59px] flex items-center justify-between gap-2 group2 border-b border-gray-100 text-lmd text-gray-700">
            <div className="flex items-center gap-2">
              <div style={{ background: getColorFromId(sup?.customer_id || sup?.lead_id || Number(v4())) }}
                className="w-10 h-10 text-[28px] leading-[36px] font-medium rounded-full flex flex-row items-center justify-center text-white"
              >
                {sup?.fullname?.charAt(0)?.toUpperCase()}
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-medium">{sup?.fullname}</span>
                <span className="text-gray-500">{sup?.phone_number || t('no_information_phone_number')}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="flex flex-col gap-1 mt-1">
        <span className="min-w-[62px] flex-none">{t("note")}: </span>
        <textarea
          className="h-20 outline-none border border-gray-100 rounded-sm py-2.5 px-3"
          value={data?.note || String(t('no_information'))}
          readOnly
        />
      </div>
    </div>
  </div>
}
