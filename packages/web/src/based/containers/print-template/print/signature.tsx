import { TemplatePrintPageType } from "core-model";
import { useWarehosuePrintBillContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";

interface IProps {
    template: TemplatePrintPageType
}

export const Signature = observer(({ template }: IProps) => {
    const [t, i18n, ready] = useTranslation("warehouse-print-modal");
    const { dataPrint } = useWarehosuePrintBillContext()

    return (
        <div className={`flex flex-col w-full mb-4 break-inside-avoid ${template.header}`} >
            <div className="w-full h-[156px] flex flex-row justify-end space-x-2">
                <div className="w-1/4 flex flex-col items-center">
                    <span className=" font-medium text-gray-900">{t('director')}</span>
                    <span className="italic  text-gray-900">({t('signature_desc')})</span>
                </div>
                {dataPrint.is_accountant &&
                    <div className="w-1/4 flex flex-col items-center">
                        <span className=" font-medium text-gray-900">{t('accountant')}</span>
                        <span className="italic  text-gray-900">({t('signature_desc')})</span>
                    </div>
                }
                {dataPrint.is_cashier &&
                    <div className="w-1/4 flex flex-col items-center">
                        <span className=" font-medium text-gray-900">{t('cashier')}</span>
                        <span className="italic  text-gray-900">({t('signature_desc')})</span>
                    </div>
                }
                <div className="w-1/4 flex flex-col items-center">
                    <span className=" font-medium text-gray-900">{t('payer')}</span>
                    <span className="italic  text-gray-900">({t('signature_desc')})</span>
                </div>
            </div>
        </div >
    )
})