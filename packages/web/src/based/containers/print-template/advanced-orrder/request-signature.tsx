import { AdvancedOrderTemplateModel, TemplatePrintPageType } from "core-model";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";

interface IProps {
    template: TemplatePrintPageType
    dataBill: AdvancedOrderTemplateModel
}

export const RequestSinature = observer(({ template, dataBill }: IProps) => {
    const [t, i18n, ready] = useTranslation("print_template", { keyPrefix: "payment_order_template" });

    return (
        <div className={`flex flex-col w-full mb-4 break-inside-avoid ${template.header}`} >
            <div className="w-full h-[156px] flex flex-row justify-start space-x-2">
                <div className="w-1/4 flex flex-col items-center">
                    <span className=" font-medium text-gray-900">{t('requester')}</span>
                    <span className="italic  text-gray-900">({t('signature_desc')})</span>
                </div>
                {Array.from({ length: dataBill.approver_count }).map((_, index) => (
                    <div key={index} className="w-1/4 flex flex-col items-center">
                        <span className=" font-medium text-gray-900">{t('approver')} {index + 1}</span>
                        <span className="italic  text-gray-900">({t('signature_desc')})</span>
                    </div>
                ))}
            </div>
        </div >
    )
})