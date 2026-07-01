import { PropsProjectSurveyPerformerInforModel, PropsProjectSurveySupportInforModel } from "core-model"
import { useCreateProjectSurveyContext } from "core-modules"
import { useCoreStores } from "core-store"
import { observer } from "mobx-react"
import moment from "moment"
import { useEffect } from "react"
import Barcode from "react-barcode"
import { useTranslation } from "react-i18next"
import { DropdownSelectContactCustomer } from "src/based/containers/dropdown-select-contact-customer"
import { DropdownSelectProjectProperty } from "src/based/containers/dropdown-select-project-property"
import { DropdownSelectUserProject } from "src/based/containers/dropdown-select-user-project"
import { PropsItemPerformerInformation } from "src/modules/real-estate/components/props-item-performer-info"
import { PropsItemSupporterInformation } from "src/modules/real-estate/components/props-item-supporter-info"
import { DatePickerAnt } from "web-components"

export const ContentProjectSurveyPlanContainer = observer(() => {
  const [t] = useTranslation("real_estate", { keyPrefix: "list" })
  const { sessionStore } = useCoreStores()
  const { data } = useCreateProjectSurveyContext()
  useEffect(() => {
    data.created_by_name = sessionStore?.profile?.fullname
    data.created_by_id = sessionStore?.profile?.id
    data.created_at = moment()?.toString()
  }, [sessionStore])

  const onRemoveSurveyPerformer = (id: number) => {
    data!.survey_performer_infors = data.survey_performer_infors?.filter(item => item?.user_id !== id)
  }

  const onRemoveSupporter = (id) => {
    data!.survey_support_infors = data?.survey_support_infors?.filter(item => (item?.lead_id || item?.customer_id) !== id)
  }

  const onSelectSurveySupporter = (key: number, value: any) => {
    let newValue: PropsProjectSurveySupportInforModel = {
      lead_id: key === 1 && value?.id,
      customer_id: key === 2 && value?.id,
      fullname: value?.fullname,
      phone_number: value?.phone_number,
    }
    if (data?.survey_support_infors?.length === 0) {
      data!.survey_support_infors = [newValue]
    } else {
      if (!data?.survey_support_infors?.includes(value?.id)) {
        data?.survey_support_infors?.push(newValue)
      }
    }
  }

  const onSelectSurveyPerformer = (value) => {

    let newValue: PropsProjectSurveyPerformerInforModel = {
      user_id: value?.id,
      fullname: value?.fullname,
      phone_number: value?.phone_number,
    }
    if (data?.survey_performer_infors?.length === 0) {
      data!.survey_performer_infors = [newValue]
    } else {
      if (!data?.survey_performer_infors?.includes(value?.id)) {
        data?.survey_performer_infors?.push(newValue)
      }
    }
  }

  const getExcludeIds = () => {
    let lead: number[] = [];
    let customer: number[] = [];
    data?.survey_support_infors?.forEach(item => {
      if (item.lead_id) {
        lead.push(item.lead_id)
      }
      if (item.customer_id) {
        customer.push(item.customer_id)
      }
    })
    return { lead, customer }
  }


  return <div>
    <div className="h-[92px] flex items-center justify-between px-3 border-b-[2px]  border-dashed border-gray-100">
      <div className="w-[160px] h-[65px] flex flex-col gap-1">
        <Barcode format="CODE128" value={data.code!} width={1} displayValue={false} height={42} margin={0} marginRight={14} background="transparent" />
        <span className="text-lxs text-gray-900">{data?.code}</span>
      </div>
      <span className="text-[20px] leading-[28px] text-gray-900 font-semibold">{t('survey_plan')?.toUpperCase()}</span>
      <span className="text-llg text-gray-700 w-[160px] flex-none"></span>
    </div>
    <div className="p-3 mb-2 grid grid-cols-2 gap-6 text-md text-gray-900">
      <DropdownSelectProjectProperty
        value={data?.project}
        placeholder={t('project_per_property')!}
        onSelect={value => data!.project = value}
      />
      <div className="flex flex-col gap-1">
        <div className="flex">
          <span className="min-w-[110px] text-end text-llg font-medium">{t('information')}</span>
        </div>
        <div className="flex gap-2">
          <span className="min-h-[22px] min-w-[110px] text-end">{t('created_at')}:</span>
          <span>{moment().format("DD/MM/YYYY")}</span>
        </div>
        <div className="flex gap-2">
          <span className="min-h-[22px] min-w-[110px] text-end flex-none">{t('created_by')}:</span>
          <span className="flex-none line-clamp-1">{sessionStore?.profile?.fullname}</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex-none min-w-[110px] text-end text-gray-900 ">{t('implementer')}:</div>
          <div className="w-full">
            {data?.survey_performer_infors?.length === 0 &&
              <DropdownSelectUserProject
                placeholder={t('choose_the_executor')!}
                showButtonAdd={false}
                onSelect={(value) => onSelectSurveyPerformer(value)}
                data={data?.survey_performer_infors}
                exclude_ids={data?.survey_performer_infors?.map(item => Number(item?.user_id))}
              />}
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex-none min-w-[110px] text-end text-gray-900 invisible"></div>
          <div className="w-full">
            {(data?.survey_performer_infors?.length ?? 0) > 0 &&
              <div className="flex flex-col gap-1 text-lmd">
                {data?.survey_performer_infors?.map((item: PropsProjectSurveyPerformerInforModel, index) => (
                  <PropsItemPerformerInformation
                    item={item}
                    index={index}
                    onRemove={onRemoveSurveyPerformer}
                  />
                ))}
              </div>}
            {(data?.survey_performer_infors?.length ?? 0) > 0 &&
              <div className="w-full mt-2">
                <DropdownSelectUserProject
                  placeholder={t('enter_name_implementer')!}
                  showButtonAdd={true}
                  onSelect={(value) => onSelectSurveyPerformer(value)}
                  data={data?.survey_performer_infors}
                  exclude_ids={data?.survey_performer_infors?.map(item => Number(item?.user_id))}
                />
              </div>}
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="min-h-[22px] min-w-[110px] text-end">{t('implementation_date')}:</span>
          <div className="w-full border-b border-gray-100">
            <DatePickerAnt
              format="DD/MM/YYYY"
              placeholder={t("select_implementation_date")!}
              className="p-0 w-full border-b border-gray-100"
              value={data?.survey_expected_date ? moment(data?.survey_expected_date) : undefined}
              onChange={(value) => {
                data!.survey_expected_date = moment(value)?.format("YYYY-MM-DD")?.toString()
              }}
              disableDate={"before"}
            />
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="min-w-[110px] text-end">{t('supporter')}:</span>
          <div className="w-full">
            {data?.survey_support_infors?.length === 0 && <div className="flex-none w-full">
              <DropdownSelectContactCustomer
                placeholder={t('choose_the_supporter')}
                showButtonAdd={false}
                onSelect={(key, value) => onSelectSurveySupporter(key, value)}
                exclude_ids={getExcludeIds()}
              />
            </div>}
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex-none min-w-[110px] text-end text-gray-900 invisble"></div>
          <div className="w-full">
            {(data?.survey_support_infors?.length ?? 0) > 0 &&
              <div className="flex flex-col gap-1 text-lmd">
                {data?.survey_support_infors?.map((item, index) => (
                  <PropsItemSupporterInformation item={item} index={index} onRemove={onRemoveSupporter} />
                ))}
              </div>}
            {(data?.survey_support_infors?.length ?? 0) > 0 &&
              <div className="w-full mt-2">
                <DropdownSelectContactCustomer
                  placeholder={t('enter_name_supporter')}
                  showButtonAdd={true}
                  onSelect={(key, value) => {
                    onSelectSurveySupporter(key, value)
                  }}
                  exclude_ids={getExcludeIds()}
                />
              </div>}
          </div>
        </div>
        <div className="flex flex-col gap-0.5">
          <div className="flex w-[110px] justify-end">
            {t('note')}:
          </div>
          <div className="flex ml-[62px]">
            <textarea
              className="w-full h-20 border border-gray-100 rounded-sm py-2.5 px-3 outline-none"
              value={data?.note}
              onChange={(e) => data!.note = e.target.value}
              placeholder={t('enter_note')!}
            />
          </div>
        </div>
      </div>
    </div>
  </div>
})
