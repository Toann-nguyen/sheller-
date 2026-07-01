import { observer } from 'mobx-react';
import { useTranslation } from 'react-i18next';

interface IProps {
}

export const TitleListTransactionCompanyDetail = observer(() => {
    const [t, i18n, ready] = useTranslation('company', { keyPrefix: 'detail' });
    return (
        <div className='flex flex-row w-full h-10 items-center font-medium border-b'>
            <span className='w-[53px] px-3 flex-none'>{t("stt")}</span>
            <span className='w-[15%] flex-none px-3'>{t("time")}</span>
            <span className='w-full px-3'>{t("note")}</span>
            <span className='w-[15%] flex-none px-3'>{t("status")}</span>
            <span className='w-[15%] flex-none px-3'>{t("implermenter")}</span>
            <span className='w-[15%] flex-none px-3'>{t("reciever")}</span>
        </div>
    );
});
