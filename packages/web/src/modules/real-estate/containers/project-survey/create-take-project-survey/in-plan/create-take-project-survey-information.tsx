import classNames from "classnames"
import { getColorFromId } from "core-common"
import { ProjectSurveyModel, ProjectSurveyResultModel, PropsProjectSurveyPerformerInforModel, PropsProjectSurveySupportInforModel } from "core-model"
import { observer } from "mobx-react"
import moment from "moment"
import { useTranslation } from "react-i18next"
import { DropdownSelectContactCustomer } from "src/based/containers/dropdown-select-contact-customer"
import { DropdownSelectUserProject } from "src/based/containers/dropdown-select-user-project"
import { v4 } from "uuid"
import { IconBase } from "web-components"

interface IProps {
    dataSurveyPlan?: ProjectSurveyModel;
    data: ProjectSurveyResultModel;
}

export const CreateTakeProjectSurveyInformationInPlan = observer(({ data, dataSurveyPlan }: IProps) => {
    const [t, i18n, ready] = useTranslation('real_estate', { keyPrefix: 'detail' });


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

    return <>
        <div className="flex flex-col p-3 gap-2">
            <span className="font-medium text-gray-900">{t('expected_survey')}</span>
            <div className="flex gap-1">
                <span className="flex-none">{t('implementation_date')}:</span>
                <span>{moment(dataSurveyPlan?.survey_expected_date)?.format("DD/MM/YYYY")}</span>
            </div>
            <div className="w-full">
                <span className="h-[21px]">{t('survey_person')}:</span>
                {dataSurveyPlan?.survey_performer_infors?.map((performer, idx) => (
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
            <div className="w-full">
                <span className="h-[21px]">{t('supporter')}:</span>
                {dataSurveyPlan?.survey_support_infors?.map((sup, idx) => (
                    <div className="h-[59px] flex items-center justify-between gap-2 group2 border-b border-gray-100 text-lmd text-gray-700">
                        <div className="flex items-center gap-2">
                            <div style={{ background: getColorFromId(sup.customer_id || sup.lead_id || Number(v4())) }}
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
            <span>{t('note')}:</span>
            <textarea
                className="h-20 outline-none border border-gray-100 rounded-sm py-2.5 px-3"
                value={dataSurveyPlan?.note || String(t('no_information'))}
                readOnly
            />
        </div>
        <div className="flex flex-col p-3 gap-2">
            <span className="font-medium text-gray-900">{t('actual_survey')}</span>
            <div className="flex gap-1">
                <span className="flex-none">{t('implementation_date')}:</span>
                <span>{moment().format("DD/MM/YYYY")}</span>
            </div>
            <div className="w-full">
                <div className="flex items-start justify-between gap-1">
                    <span className="flex-none">{t('survey_person')}:</span>
                    <div className="w-full">
                        {data?.survey_performer_infors?.length === 0 &&
                            <DropdownSelectUserProject
                                placeholder={t('enter_name_implementer')!}
                                showButtonAdd={data.survey_performer_infors!.length > 0}
                                onSelect={(value) => onSelectSurveyPerformer(value)}
                                data={data?.survey_performer_infors}
                                exclude_ids={data?.survey_performer_infors?.map(item => Number(item.user_id))}
                            />}
                    </div>
                </div>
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
                        <button
                            onClick={() => onRemoveSurveyPerformer(performer.user_id!)}
                            className={classNames("h-7 w-7 flex-none rounded-full text-gray-500 hover:bg-gray-50 hover:text-red-300 group2-hover:visible invisible")}>
                            <IconBase icon="delete-outline" size={16} color={"currentColor"} />
                        </button>
                    </div>
                ))}
                {data?.survey_performer_infors && data?.survey_performer_infors?.length > 0 &&
                    <div className="mt-2">
                        <DropdownSelectUserProject
                            placeholder={t('enter_name_implementer')!}
                            showButtonAdd={data.survey_performer_infors!.length > 0}
                            onSelect={(value) => onSelectSurveyPerformer(value)}
                            data={data?.survey_performer_infors}
                            exclude_ids={data?.survey_performer_infors?.map(item => Number(item.user_id))}
                        />
                    </div>}
            </div>
            <div className="w-full">
                <div className="flex items-start gap-1">
                    <span className="flex-none">{t('supporter')}:</span>
                    <div className="w-full">
                        {data?.survey_support_infors?.length === 0 && <DropdownSelectContactCustomer
                            placeholder={t('enter_name_supporter')}
                            showButtonAdd={data.survey_support_infors!.length > 0}
                            onSelect={(key, value) => {
                                onSelectSurveySupporter(key, value)
                            }}
                        />}
                    </div>
                </div>
                {data?.survey_support_infors?.map((sup, idx) => (
                    <div className="h-[59px] flex items-center justify-between gap-2 group2 border-b border-gray-100 text-lmd text-gray-700">
                        <div className="flex items-center gap-2">
                            <div style={{ background: getColorFromId(sup.customer_id || sup.lead_id || Number(v4())) }}
                                className="w-10 h-10 text-[28px] leading-[36px] font-medium rounded-full flex flex-row items-center justify-center text-white"
                            >
                                {sup?.fullname?.charAt(0)?.toUpperCase()}
                            </div>
                            <div className="flex flex-col gap-1">
                                <span className="font-medium">{sup?.fullname}</span>
                                <span className="text-gray-500">{sup?.phone_number || t('no_information_phone_number')}</span>
                            </div>
                        </div>
                        <button
                            onClick={() => onRemoveSupporter(sup?.customer_id || sup?.lead_id)}
                            className={classNames("h-7 w-7 flex-none rounded-full text-gray-500 hover:bg-gray-50 hover:text-red-300 group2-hover:visible invisible")}>
                            <IconBase icon="delete-outline" size={16} color={"currentColor"} />
                        </button>
                    </div>
                ))}
                {data?.survey_support_infors && data?.survey_support_infors!.length > 0 && <div className="mt-2">
                    <DropdownSelectContactCustomer
                        placeholder={t('enter_name_supporter')}
                        showButtonAdd={data.survey_support_infors!.length > 0}
                        onSelect={(key, value) => {
                            onSelectSurveySupporter(key, value)
                        }}
                        exclude_ids={getExcludeIds()}
                    />
                </div>}
            </div>
            <span>{t('note')}:</span>
            <textarea
                className="h-20 outline-none border border-gray-100 rounded-sm py-2.5 px-3"
                value={data.note}
                placeholder={t('enter_note')!}
            />
        </div>
    </>
})
