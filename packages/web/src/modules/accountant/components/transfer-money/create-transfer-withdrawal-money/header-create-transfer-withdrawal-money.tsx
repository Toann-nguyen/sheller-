import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";

export const HeaderCreateTransferWithdrawalMoney = observer(() => {
    const [t, i18n, ready] = useTranslation('accountant', { keyPrefix: 'transfer_money' });
    return (
        <div className='w-full h-12 flex-none flex flex-row justify-between px-3 border-b border-gray-100 items-center '>
            <span className='font-medium text-llg'>{t('add_new')}</span>
        </div>
    );
})