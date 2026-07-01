import classNames from "classnames";
import { getColorFromId } from "core-common";
import { PropsProjectSurveyPerformerInforModel, PropsProjectSurveySupportInforModel } from "core-model";
import { useCreateProjectSurveyResultContext, useManagementProjectSurveyContext } from "core-modules";
import { PROJECT_SURVEY_RESULT_TYPE } from "core-server";
import { observer } from "mobx-react";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { DropdownSelectContactCustomer } from "src/based/containers/dropdown-select-contact-customer";
import { DropdownSelectUserProject } from "src/based/containers/dropdown-select-user-project";
import { InformationProjectSurveyDetail } from "src/modules/real-estate/components/project-survey/project-survey-detail/personal-information";
import { v4 } from "uuid";
import { IconBase, RadioGroup2 } from "web-components";
import { ContentResultSurveyContainer } from "../../project-survey-detail/content-result-survey/content-result-survey-container";

export const SurveyProjectInformation = observer(() => {
    const [t, i18n, ready] = useTranslation('real_estate', { keyPrefix: 'detail' });
    const { data } = useCreateProjectSurveyResultContext()
    const { itemUpdate } = useManagementProjectSurveyContext()

    const dataGroupRadio = [
        { value: PROJECT_SURVEY_RESULT_TYPE.IN_PLAN, label: t("in_plan") },
        { value: PROJECT_SURVEY_RESULT_TYPE.OUT_PLAN, label: t("no_plan") }
    ]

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

    return (
        <div className="text-md text-gray-700">
            <div className="grid grid-cols-3 border-b border-gray-100">
                <div className="flex flex-col gap-1">
                    <span className="text-gray-900 font-medium px-3 pt-2.5 text-llg">{t("survey_plans")}</span>
                    <RadioGroup2
                        value={1}
                        data={dataGroupRadio}
                        size="medium"
                        // onChange={(value) => data.is_service = value}
                        className="px-1"
                        primary
                    />
                    <div className="ml-[34px] w-[261px] h-[68px] flex-none flex flex-col px-3 py-2.5 gap-2 bg-gray-50 rounded-sm">
                        <span>{t('plan')}: <span className="text-llg text-gray-900 font-medium">{itemUpdate?.code || t('no_information')}</span></span>
                        <span>{t('expected_implementation')}: {itemUpdate?.survey_expected_date ? moment(itemUpdate?.survey_expected_date).format("DD/MM/YYYY") : t('no_information')}</span>
                    </div>
                </div>
                <div className="flex flex-col p-3 gap-2">
                    <span className="font-medium text-gray-900">{t('expected_survey')}</span>
                    <div className="flex gap-1">
                        <span className="flex-none">{t('implementation_date')}:</span>
                        <span>{moment(itemUpdate?.survey_expected_date)?.format("DD/MM/YYYY")}</span>
                    </div>
                    <div className="w-full">
                        <span>{t('survey_person')}:</span>
                        {itemUpdate?.survey_performer_infors?.map((performer, idx) => (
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
                        <span>{t('supporter')}:</span>
                        {itemUpdate?.survey_support_infors?.map((sup, idx) => (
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
                        value={itemUpdate?.note || String(t('no_information'))}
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
                                <DropdownSelectUserProject
                                    placeholder={t('enter_name_implementer')!}
                                    showButtonAdd={data.survey_performer_infors!.length > 0}
                                    onSelect={(value) => onSelectSurveyPerformer(value)}
                                    data={data?.survey_performer_infors}
                                />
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
                    </div>
                    <div className="w-full">
                        <div className="flex items-start gap-1">
                            <span className="flex-none">{t('supporter')}:</span>
                            <div className="w-full">
                                <DropdownSelectContactCustomer
                                    placeholder={t('enter_name_supporter')}
                                    showButtonAdd={data.survey_support_infors!.length > 0}
                                    onSelect={(key, value) => {
                                        onSelectSurveySupporter(key, value)
                                    }}
                                />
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
                    </div>
                    <span>{t('note')}:</span>
                    <textarea
                        className="h-20 outline-none border border-gray-100 rounded-sm py-2.5 px-3 placeholder:text-gray-500"
                        value={data.note}
                        placeholder={t('enter_note')!}
                    />
                </div>
            </div>
            <InformationProjectSurveyDetail data={itemUpdate?.project} />
            <div className="pt-5 pb-4">
                <ContentResultSurveyContainer data={data} isUpdate={true} />
            </div>
        </div>
    )
});