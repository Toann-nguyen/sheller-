import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";

interface IProps {
    signData?: any
}

export const SignatureExpenseBillDetail = observer(({ signData }: IProps) => {
    const [t, i18n, ready] = useTranslation("accountant", { keyPrefix: "advance_refund_money" });


    return (
        <div className="flex flex-col w-full mb-4 break-inside-avoid text-[9px] leading-[14px] text-p11 gap-p4" >
            <span className="text-right text-gray-900 italic my-4">{t('day')} ... {t('month')} ... {t('year')} ...</span>
            <div className="w-full grid grid-cols-4 space-x-2 flex-wrap">
                {signData && <div className="h-[90px] flex flex-col items-center gap-p1">
                    <span className="font-medium text-gray-900">{t('proponent')}</span>
                    <span className="italic text-gray-900">({t('signature_desc')})</span>
                </div>}
                {signData?.map((item, index) => {
                    return (
                        <div key={index} className="h-[90px] flex flex-col items-center gap-p1">
                            <span className="font-medium text-gray-900">{t(`approver${index + 1}`)}</span>
                            <span className="italic text-gray-900">({t('signature_desc')})</span>
                        </div>
                    )
                })}
            </div>
            <div className="w-full h-[156px] grid grid-cols-4 space-x-2">
                <div className=" flex flex-col items-center text-p11 gap-p1">
                    <span className="font-medium text-gray-900">{t('director')}</span>
                    <span className="italic text-gray-900">({t('signature_desc')})</span>
                </div>
                <div className=" flex flex-col items-center gap-p1">
                    <span className="font-medium text-gray-900">{t('accountant')}</span>
                    <span className="italic text-gray-900">({t('signature_desc')})</span>
                </div>
                <div className=" flex flex-col items-center gap-p1">
                    <span className="font-medium text-gray-900">{t('treasurer')}</span>
                    <span className="italic text-gray-900">({t('signature_desc')})</span>
                </div>
                <div className=" flex flex-col items-center gap-p1">
                    <span className="font-medium text-gray-900">{t('payer_money')}</span>
                    <span className="italic text-gray-900">({t('signature_desc')})</span>
                </div>
            </div>

        </div >
    )
})
