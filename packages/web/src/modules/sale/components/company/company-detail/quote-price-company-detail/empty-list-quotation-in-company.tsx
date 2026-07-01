import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { ButtonBase, IconBase } from "web-components";

interface IProps {
    handleOpenPageQuotationPrice: () => void
}

export const EmptyListQuotationInCompany = observer(({ handleOpenPageQuotationPrice }: IProps) => {
    const [t, i18n, ready] = useTranslation('company', { keyPrefix: 'detail' });

    return (
        <div className="flex flex-col justify-center items-center gap-3 h-[350px]">
            <IconBase icon="pricing-outline" color="#CBCBCB" className="w-[60px] h-[60px]" />
            <span className="text-lmd text-gray-500">{t('there_are_no_quotation_yet')}</span>
            <ButtonBase
                label={t('add_quotation')!}
                size='xs'
                type='button'
                template='ActionBlueOutline'
                onClick={() => handleOpenPageQuotationPrice()}
                className="rounded-none"
            />
        </div>

    )
})