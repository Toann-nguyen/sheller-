import { useBilOfladingInCheckSheetContext, useCreateControllingBillsContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";

export const ShowEmtyItem = observer(() => {
    const [t, i18n, ready] = useTranslation('shipping', { keyPrefix: 'fee_and_code_reconciliation' });
    const { data } = useBilOfladingInCheckSheetContext()
    const { data: dataCreate } = useCreateControllingBillsContext()

    return (
        <div className="w-full">
            {
                data.length == 0 &&
                <div className="w-full h-[200px] flex flex-col items-center justify-center space-y-2">
                    <IconBase icon="bill-outline" size={60} color={Colors.gray[300]} />
                    <span className="text-lmd text-gray-300 mb-[6px]">{t('empty_bill_of_lading')}</span>
                    {data.length == 0 && dataCreate.isCheckValidate && <span className="text-lsm font-normal text-red-300">{t("error_emty_bill_of_lading")}</span>}
                </div>
            }
        </div>
    )
})