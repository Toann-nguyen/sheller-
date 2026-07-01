import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";

export const TitleListQuotationCompanyDetail = observer(() => {
    const [t, i18n, ready] = useTranslation('company', { keyPrefix: 'detail' });

    return (
        <div className='flex font-[500] flex-row w-full h-10 items-center  border-b'>
            <span className='w-[53px] px-3 flex-none'>{t("stt")}</span>
            <span className='w-[15%] flex-none px-3'>{t("quote_code")}</span>
            <span className='w-[10%] flex-none px-3'>{t("create_at")}</span>
            <span className='w-full px-3'>{t("user_at")}</span>
            <span className='w-[20%] flex-none px-3'>{`${t("customer")}/${t("contact")}`}</span>
            <span className='w-[20%] flex-none px-3'>{t("validity")}</span>
            <span className='w-[10%] flex-none px-3'>{t("value")}</span>
            <span className='w-[54px] flex-none'></span>
        </div>
    )
})