import { observer } from 'mobx-react';
import { useTranslation } from 'react-i18next';

interface IProps {
}

export const TitleListOrderCompanyDetail = observer(() => {
    const [t, i18n, ready] = useTranslation('company', { keyPrefix: 'detail' });
    return (
        <div className='flex flex-row w-full h-10 items-center font-medium border-b'>
            <span className='w-[53px] px-3 flex-none'>{t("stt")}</span>
            <span className='w-[20%] px-3'>{t("code_order")}</span>
            <span className='w-[15%] px-3'>{t("created_at")}</span>
            <span className='w-full px-3'>{t("created_by")}</span>
            <span className='w-[15%] px-3'>{t("total_amount")}(VNĐ)</span>
            <span className='w-[15%] px-3'>{t("status")}</span>
        </div>
    );
});
