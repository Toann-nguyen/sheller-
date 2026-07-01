import { CompanyDetailQuotePriceContext, CompanyDetailQuotePriceContextType, CompanyDetailQuotePriceFilterType, CompanyDetailQuotePriceProvider, useCompanyDetailContext } from "core-modules";
import { observer } from 'mobx-react';
import { useContext, useState } from "react";
import { useTranslation } from "react-i18next";
import { BaseList2 } from "src/based/containers/base-list-2";
import { EmptyListQuotationInCompany } from "src/modules/sale/components/company/company-detail/quote-price-company-detail/empty-list-quotation-in-company";
import { ItemListQuotationInCompany } from "src/modules/sale/components/company/company-detail/quote-price-company-detail/item-list-quotation-in-company";
import { TitleListQuotationCompanyDetail } from "src/modules/sale/components/company/company-detail/quote-price-company-detail/title-list-quotation-in-company";
import { Colors } from "web-assets";
import { IconBase } from "web-components";

export const QuotationInCompany = observer(({ }) => {
    const { companyId } = useCompanyDetailContext();
    const [t, i18n, ready] = useTranslation('company', { keyPrefix: 'detail' });
    const [isOpenDropDown, setOpenDropdown] = useState<boolean>(false)
    const handleOpenPageQuotationPrice = () => {
        const currentOrigin = window.location.origin;
        window.open(`${currentOrigin}/sale/expected_price`, '_blank');
    }
    return (
        <div className="w-full h-full">
            <CompanyDetailQuotePriceProvider object_id={Number(companyId)} object_type={2}>
                <BaseList2<CompanyDetailQuotePriceFilterType, CompanyDetailQuotePriceContextType>
                    renderItem={(item, index) => <ItemListQuotationInCompany item={item} index={index} context={CompanyDetailQuotePriceContext} />}
                    context={CompanyDetailQuotePriceContext}
                    label={t('quotation')?.toLocaleLowerCase() || ''}
                    advanceHeader={<div></div>}
                    renderTitle={<TitleListQuotationCompanyDetail />}
                    renderEmpty={<EmptyListQuotationInCompany handleOpenPageQuotationPrice={handleOpenPageQuotationPrice} />}
                />

                <ButtonAddQuotePrice context={CompanyDetailQuotePriceContext} handleOpenPageQuotationPrice={handleOpenPageQuotationPrice} />

            </CompanyDetailQuotePriceProvider>
        </div>
    );
})

const ButtonAddQuotePrice = ({ context, handleOpenPageQuotationPrice }) => {
    const { data } = useContext(context) as CompanyDetailQuotePriceContextType;
    const [t, i18n, ready] = useTranslation('company', { keyPrefix: 'detail' });

    return (
        <>
            <div className="px-3 py-2">
                {data.length > 0 && <button className="flex flex-row items-center space-x-1" onClick={() => handleOpenPageQuotationPrice()}>
                    <IconBase icon="add-outline" size={'16px'} color={Colors.blue[400]} />
                    <span className="text-md text-blue-400">{t('add')}</span>
                </button>}
            </div>
        </>
    )
}