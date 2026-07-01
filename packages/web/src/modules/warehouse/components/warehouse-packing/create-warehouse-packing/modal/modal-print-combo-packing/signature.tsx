import { useWarehosuePrintBillContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";

export const Signature = observer(() => {
    const [t, i18n, ready] = useTranslation("warehouse-print-modal");
    const { dataPrint } = useWarehosuePrintBillContext();

    return (
        <div className="flex flex-col w-full mb-4 break-inside-avoid" >
            <span className="text-md text-right text-gray-900 italic my-4">{t('date')} ... {t('month')} ... {t('year')} ...</span>
            <div className="w-full h-[156px] flex flex-row justify-end space-x-2">
                <div className="w-1/4 flex flex-col items-center">
                    <span className="text-md font-medium text-gray-900">{t('director')}</span>
                    <span className="italic text-md text-gray-900">({t('signature_desc')})</span>
                </div>
                {dataPrint.is_accountant &&
                    <div className="w-1/4 flex flex-col items-center">
                        <span className="text-md font-medium text-gray-900">{t('accountant')}</span>
                        <span className="italic text-md text-gray-900">({t('signature_desc')})</span>
                    </div>
                }
                
                {dataPrint.is_storekeeper &&
                    <div className="w-1/4 flex flex-col items-center">
                        <span className="text-md font-medium text-gray-900">{t('warehouse_manager')}</span>
                        <span className="italic text-md text-gray-900">({t('signature_desc')})</span>
                    </div>
                }
                {dataPrint.is_signature_packing &&
                    <div className="w-1/4 flex flex-col items-center">
                        <span className="text-md font-medium text-gray-900">{t('packing_by')}</span>
                        <span className="italic text-md text-gray-900">({t('signature_desc')})</span>
                    </div>
                }
            </div>

        </div >
    )
})