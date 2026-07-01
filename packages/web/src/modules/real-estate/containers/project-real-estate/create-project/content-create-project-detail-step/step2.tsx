import classNames from "classnames";
import { dataInvestmentGoalsProject } from "core-assets";
import { getColorFromId } from "core-common";
import { PropsProjectSurveyPerformerInforModel, PropsProjectSurveySupportInforModel } from "core-model";
import { useCreateProjectRealEstateContext } from "core-modules";
import { observer } from "mobx-react";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { DropdownSelectContactCustomer } from "src/based/containers/dropdown-select-contact-customer";
import { DropdownSelectUserProject } from "src/based/containers/dropdown-select-user-project";
import { v4 } from "uuid";
import { CheckBox, DatePickerAnt, IconBase } from "web-components";

export const ContentCreateProjectDetailStep2 = observer(() => {
  const { data } = useCreateProjectRealEstateContext()
  const [t] = useTranslation("real_estate", { keyPrefix: "detail" });

  const onSelectSurveyPerformer = (value) => {
    let newValue: PropsProjectSurveyPerformerInforModel = {
      user_id: value?.id,
      fullname: value?.fullname,
      phone_number: value?.phone_number,
    }
    if (data?.survey_plan?.survey_performer_infors?.length === 0) {
      data!.survey_plan!.survey_performer_infors = [newValue]
    } else {
      if (!data?.survey_plan?.survey_performer_infors?.includes(value?.id)) {
        data?.survey_plan?.survey_performer_infors?.push(newValue)
      }
    }
  }

  const onSelectSurveySupporter = (key, value) => {
    let newValue: PropsProjectSurveySupportInforModel = {
      lead_id: key === 1 && value?.id,
      customer_id: key === 2 && value?.id,
      fullname: value?.fullname,
      phone_number: value?.phone_number,
    }
    if (data?.survey_plan?.survey_support_infors?.length === 0) {
      data!.survey_plan!.survey_support_infors = [newValue]
    } else {
      if (!data?.survey_plan?.survey_support_infors?.includes(value?.id)) {
        data?.survey_plan?.survey_support_infors?.push(newValue)
      }
    }
  }

  const onRemovePerformer = (id) => {
    data!.survey_plan!.survey_performer_infors = data?.survey_plan?.survey_performer_infors?.filter(item => item?.user_id !== id)
  }

  const onRemoveSupporter = (id) => {
    data!.survey_plan!.survey_support_infors = data?.survey_plan?.survey_support_infors?.filter(item => (item?.lead_id || item?.customer_id) !== id)
  }


  console.log("DATAA", data.survey_plan?.survey_performer_infors)

  return (
    <div className="text-lmd text-gray-700 p-3">
      <div className="flex flex-col">
        <span className="font-medium ">{t('investor_project_wishes')}</span>
        <div className="flex items-center gap-2 -ml-1.5 mt-1.5">
          {dataInvestmentGoalsProject?.map(item => (
            <CheckBox
              label={t(item?.label)}
              size="md"
              checked={data?.purpose_wishes?.includes(item.value)}
              onChange={() => {
                if (data?.purpose_wishes?.includes(item.value)) {
                  data.purpose_wishes = data?.purpose_wishes?.filter(it => it !== item.value)
                } else {
                  data?.purpose_wishes?.push(item.value)
                }
              }}
              primary={true}
            />
          ))}
        </div>
        <textarea
          rows={5}
          className="px-3 py-2.5 w-full text-md placeholder:text-gray-500 outline-none border border-gray-100 rounded-sm"
          placeholder={t('note')!}
          value={data?.note_wishes}
          onChange={e => data.note_wishes = e.target.value}
        />
      </div>
      <div className="flex flex-col gap-1 text-md py-4">
        <span className="text-gray-900 font-medium">{t('survey_plans')}</span>
        <div className="flex items-center gap-2 mt-1">
          <div className="flex-none min-w-[110px] text-end text-gray-900 ">{t('implementation_date')}:</div>
          <div className="w-full">
            <DatePickerAnt
              format="DD/MM/YYYY"
              placeholder="dd/mm/yyyy"
              className="p-0 w-full border-b border-gray-100"
              value={data?.survey_plan?.survey_expected_date ? moment(data?.survey_plan?.survey_expected_date) : undefined}
              onChange={(value) => {
                data!.survey_plan!.survey_expected_date = String(value)
              }}
            />
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex-none min-w-[110px] text-end text-gray-900 ">{t('implementer')}:</div>
          <div className="w-full">
            {data?.survey_plan?.survey_performer_infors?.length === 0 &&
              <DropdownSelectUserProject
                placeholder={t('enter_name_implementer')!}
                showButtonAdd={false}
                onSelect={(value) => onSelectSurveyPerformer(value)}
                data={data?.project_managers}
              />}
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex-none min-w-[110px] text-end text-gray-900 invisible"></div>
          <div className="w-full">
            {(data?.survey_plan?.survey_performer_infors?.length ?? 0) > 0 &&
              <div className="flex flex-col gap-1 text-lmd">
                {data?.survey_plan?.survey_performer_infors?.map((item: PropsProjectSurveyPerformerInforModel, index) => (
                  <div key={index} className="h-[60px] flex items-center justify-between gap-2 group2 border-b border-gray-100">
                    <div className="flex items-center gap-2">
                      <div style={{ background: getColorFromId(item?.user_id || Number(v4())) }}
                        className="w-10 h-10 text-[28px] leading-[36px] font-medium rounded-full flex flex-row items-center justify-center text-white"
                      >
                        {item?.fullname?.charAt(0)?.toUpperCase()}
                      </div>
                      <div className="flex flex-col gap-1">
                        <span className="font-medium">{item?.fullname}</span>
                        <span className="text-gray-500">{item?.phone_number}</span>
                      </div>
                    </div>
                    <button
                      onClick={() => onRemovePerformer(item?.user_id)}
                      className={classNames("h-7 w-7 flex-none rounded-full text-gray-500 hover:bg-gray-50 hover:text-red-300 group2-hover:visible invisible")}>
                      <IconBase icon="delete-outline" size={16} color={"currentColor"} />
                    </button>
                  </div>
                ))}
              </div>}
            {(data?.survey_plan?.survey_performer_infors?.length ?? 0) > 0 &&
              <div className="w-full mt-2">
                <DropdownSelectUserProject
                  placeholder={t('enter_name_implementer')!}
                  showButtonAdd={true}
                  value={data?.survey_plan?.survey_performer_infors}
                  onSelect={(value) => onSelectSurveyPerformer(value)}
                  data={data?.project_managers}
                />
              </div>}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex-none min-w-[110px] text-end text-gray-900 ">{t('supporter')}:</div>
          <div className="w-full">
            {data?.survey_plan?.survey_support_infors?.length === 0 && <div className="flex-none w-full">
              <DropdownSelectContactCustomer
                placeholder={t('enter_name_supporter')}
                showButtonAdd={false}
                onSelect={(key, value) => onSelectSurveySupporter(key, value)}
              />
            </div>}
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex-none min-w-[110px] text-end text-gray-900 invisble"></div>
          <div className="w-full">
            {(data?.survey_plan?.survey_support_infors?.length ?? 0) > 0 &&
              <div className="flex flex-col gap-1 text-lmd">
                {data?.survey_plan?.survey_support_infors?.map((item, index) => (
                  <div key={index} className="h-[60px] flex items-center justify-between gap-2 group2 border-b border-gray-100">
                    <div className="flex items-center gap-2">
                      <div style={{ background: getColorFromId(item?.customer_id || item?.lead_id || Number(v4())) }}
                        className="w-10 h-10 text-[28px] leading-[36px] font-medium rounded-full flex flex-row items-center justify-center text-white"
                      >
                        {item?.fullname?.charAt(0)?.toUpperCase()}
                      </div>
                      <div className="flex flex-col gap-1">
                        <div className="flex gap-2">
                          <span className="font-medium">{item?.fullname}</span>
                          <span className="border-r border-gray-200"></span>
                          <span className="text-gray-500">{item?.phone_number || t('no_information_phone_number')}</span>
                        </div>
                        <div className="text-start text-gray-500 uppercase">
                          {t('no_information_company')}
                        </div>
                      </div>
                    </div>
                    <button
                      onClick={() => onRemoveSupporter(item?.customer_id || item?.lead_id)}
                      className={classNames("h-7 w-7 flex-none rounded-full text-gray-500 hover:bg-gray-50 hover:text-red-300 group2-hover:visible invisible")}>
                      <IconBase icon="delete-outline" size={16} color={"currentColor"} />
                    </button>
                  </div>
                ))}
              </div>}
            {(data?.survey_plan?.survey_support_infors?.length ?? 0) > 0 &&
              <div className="w-full mt-2">
                <DropdownSelectContactCustomer
                  placeholder={t('enter_project_focal_point')}
                  showButtonAdd={true}
                  onSelect={(key, value) => {
                    onSelectSurveySupporter(key, value)
                  }}
                />
              </div>}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex-none min-w-[110px] text-end text-gray-900 ">{t('note')}:</div>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex-none w-[55px] text-end text-gray-900 "></div>
          <textarea
            rows={5}
            className="px-3 py-2.5 w-full text-md placeholder:text-gray-500 outline-none border border-gray-100 rounded-sm"
            placeholder={t('enter_notes_when_surveying_the_project')!}
          />
        </div>
      </div>
    </div >
  )
})
