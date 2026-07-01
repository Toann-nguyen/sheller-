import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";

export const EmptyListTransferWithdrawalMoney = () => {
    const [t, i18n, ready] = useTranslation('accountant', { keyPrefix: 'transfer_money' });

    return (
        <div className="flex flex-col justify-center items-center gap-3 w-full h-full">
            <IconBase icon="cashflow-outline" color={Colors.gray[300]} className="w-[60px] h-[60px]" />
            <span className="text-lmd text-gray-500">{t('there_is_no_transfer_history_yet')}</span>
        </div>
    )

}