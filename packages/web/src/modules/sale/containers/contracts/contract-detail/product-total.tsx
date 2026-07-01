import { CURRENCY_MONEY } from "core-assets";
import { currencyFormat } from "core-common";
import { useContractDetailsContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";

export const ProductTotal = observer(() => {
    const data = useContractDetailsContext();

    const [t,] = useTranslation("contracts");
    return (
        <div className="w-full flex flex-row justify-end space-x-20 pr-9 pt-3 pb-[14px] border-b border-gray-100">
            <div className="flex flex-col items-end">
                <span className="font-medium text-black">{t('sum')} ({CURRENCY_MONEY.VND})</span>
            </div>
            <div className="flex flex-col items-end">
                <span className="font-medium text-black">{currencyFormat(Math.round(Number(data.totalProductValue()! + data.totalTaxProduct()!) || 0))}</span>
            </div>
        </div>
    )
})