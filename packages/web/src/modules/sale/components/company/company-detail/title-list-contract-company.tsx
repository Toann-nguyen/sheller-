import { CURRENCY_MONEY } from 'core-assets';
import { observer } from 'mobx-react';
import { useTranslation } from 'react-i18next';

interface IProps {
}

export const TitleListContractCompanyDetail = observer(() => {
    const [t, i18n, ready] = useTranslation('company', { keyPrefix: 'detail' });
    return (
        <div className='flex flex-row w-full h-10 items-center font-medium border-b'>
            <span className='w-[53px] px-3 flex-none'>{t("stt")}</span>
            <span className='w-[15%] flex-none px-3'>{t("code_contract")}</span>
            <span className='w-[5%] flex-none px-3'>{t("type_contract")}</span>
            <span className='w-[10%] flex-none px-3'>{t("created_at_contract")}</span>
            <span className='w-full px-3'>{t("created_by_contract")}</span>
            <span className='w-[20%] flex-none px-3'>{t("expire_at")}</span>
            <span className='w-[10%] flex-none px-3'>{t("signing_date")}</span>
            <span className='w-[10%] flex-none px-3'>{t("total_amount")}({CURRENCY_MONEY.VND})</span>
            <span className='w-[54px] flex-none px-3'></span>
            
        </div>
    );
});
