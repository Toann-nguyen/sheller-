import { MiningApprosalModel } from "core-model";
import { PROPS_MINING_COMMITSSION_PAYMENT_TYPE, PROPS_MINING_POLICY_TYPE } from "core-server";
import { observer } from "mobx-react";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { IconBase } from "web-components";

enum TYPE_ADD {
    SECTION = "SECTION",
    SERVICE_FEE = "SERVICE_FEE"
}

interface Props {
    item?: MiningApprosalModel
}

export const TabNewProposeMiningDetail = observer(({ item }: Props) => {
    const [t] = useTranslation('real_estate', { keyPrefix: 'detail' });
    const dataDetail = item

    const renderIcon = (key) => {
        switch (key) {
            case 1:
                return <div><IconBase icon="c-outline" size={18} color="" /></div>
            case 2:
                return <div><IconBase icon="r-outline" size={18} color="" /> </div >
            default:
                return undefined
        }
    }

    const dataMiningPolicyGroupRadio = [
        {
            value: PROPS_MINING_POLICY_TYPE.OFFICIAL_DEPOSIT,
            label: <div className=" text-gray-500 flex items-center gap-1">
                {renderIcon(1)}
                <span>{t('official_deposit')}</span>
            </div>
        },
        {
            value: PROPS_MINING_POLICY_TYPE.REGISTER_TO_WAIT,
            label: <div className="text-gray-500 flex items-center gap-1">
                {renderIcon(2)}
                <span>{t('register_to_wait')}</span>
            </div>
        },
    ]

    const dataServiceFeePaymentGroupRadio = [
        {
            value: PROPS_MINING_COMMITSSION_PAYMENT_TYPE.END_OF_MINING,
            label: t('payment_at_the_end_of_the_mining_period')
        },
        {
            value: PROPS_MINING_COMMITSSION_PAYMENT_TYPE.AFTER_SIGN_CONTRACT,
            label: t('payment_immediately_after_the_customer_signs_the_contract')
        },
        {
            value: PROPS_MINING_COMMITSSION_PAYMENT_TYPE.OTHER,
            label: t('other')
        }
    ]

    const renderLabelMiningPolicy = (value: PROPS_MINING_POLICY_TYPE) => {
        switch (value) {
            case PROPS_MINING_POLICY_TYPE.OFFICIAL_DEPOSIT:
                return t('official_deposit')
            case PROPS_MINING_POLICY_TYPE.REGISTER_TO_WAIT:
                return t('register_to_wait')
            default:
                return undefined
        }
    }


    return <div className="w-full h-full flex flex-col overflow-y-auto gap-4 p-4 text-lmd text-gray-700">
        <div className="flex flex-none flex-col gap-2">
            <span className="text-gray-900 font-medium">{t("expected")}</span>
            {dataDetail?.sections && dataDetail?.sections?.map((it, idx) => (
                <div key={idx} className="w-full h-10 flex-none bg-gray-50 px-4 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-[36px]">
                        <span className="text-lmd text-gray-900 font-medium">{t('session')} {idx + 1}</span>
                        <div className="flex gap-2 items-center">
                            <span className="flex-none">{t("start")}:</span>
                            <span>{moment(it.start_date).format("DD/MM/YYYY")}</span>
                        </div>
                        <div className="flex gap-2 items-center">
                            <span className="flex-none">{t("end")}:</span>
                            {it.end_date ? <span>{moment(it.end_date).format("DD/MM/YYYY")}</span> : <span>{t("undetermined")}</span>}
                        </div>
                    </div>
                </div>
            ))}
        </div>
        <div className="flex-none text-gray-900 font-medium">{t('mining_policy')}: <span className="text-gray-700 font-normal">{renderLabelMiningPolicy(dataDetail!.policy_type!)}</span></div>
        <div className="flex flex-col gap-2">
            <span className="text-gray-900 font-medium">{t('mining_brokerage_service_fee')}:</span>
            <div className="text-lmd text-gray-700">
                <div className="w-full h-8 font-medium flex items-center bg-gray-50 text-gray-900">
                    <div className="flex w-[86px] flex-none px-3">{t('serial_short')}</div>
                    <div className="flex w-[34%] flex-none px-3">{t('contract_type')}</div>
                    <div className="flex w-[33%] px-3">{t('service_fee')}</div>
                    <div className="flex w-[33%] px-3">{t('unit')}</div>
                </div>
                {dataDetail?.commission_fees && dataDetail?.commission_fees?.map((item, index) => (
                    <div key={index} className="w-full h-8 flex items-center border-b border-gray-100">
                        <div className="flex w-[86px] flex-none px-3">{index + 1}</div>
                        <div className="flex w-[34%] flex-none px-3 line-clamp-1">
                            <span>{item?.contract_type_name}</span>
                        </div>
                        <div className="flex w-[33%] px-3 line-clamp-1">
                            <span>{item?.fee}</span>
                        </div>
                        <div className="flex w-[33%] px-3 line-clamp-1">
                            <span>{item?.currency}</span>
                        </div>
                    </div>

                ))}
            </div>
        </div>
        <div className="flex items-center gap-2">
            <div className="flex-none text-gray-900 font-medium">{t('payment_of_service_fee')}:</div>
            {/* <RadioGroup2
                value={dataDetail?.commission_payment_type}
                data={dataServiceFeePaymentGroupRadio}
                size="medium"
                onChange={(value: PROPS_MINING_COMMITSSION_PAYMENT_TYPE) => dataDetail!.commission_payment_type = value}
                className="px-1"
                primary
                disabled
            /> */}
            <span>{dataServiceFeePaymentGroupRadio.find(x => x.value === dataDetail?.commission_payment_type)?.label}</span>
        </div>
    </div>
})
