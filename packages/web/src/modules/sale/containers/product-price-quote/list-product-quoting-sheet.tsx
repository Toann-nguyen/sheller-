import { StatusFilterProducQuotationSheet } from 'core-assets';
import { PRODUCT_QUOTE_SHEET_TYPE, ProductPriceQuoteModel } from 'core-model';
import { ProductQuotaionSheetContext, ProductQuotaionSheetContextType, ProductQuotaionSheetProvider, WarehosuePrintBillProvider } from 'core-modules';
import { observer } from 'mobx-react';
import { useTranslation } from 'react-i18next';
import { BaseList2 } from 'src/based/containers/base-list-2';
import { ItemProductPriceQuote } from '../../components/product-price-quote/item-product-price-quote';
import { FilterToolbar } from './filter/filter-toolbar';

interface IProps {
    type: PRODUCT_QUOTE_SHEET_TYPE
}
export const ListProductQuotingSheet = observer(({ type }: IProps) => {
    const [t, i18n, ready] = useTranslation('product_price_quote');

    const dataSort = [
        {
            key: '-' + StatusFilterProducQuotationSheet.created_at,
            label: t('creation_date_new_to_old') || ''
        },
        {
            key: '+' + StatusFilterProducQuotationSheet.created_at,
            label: t('creation_date_old_to_new') || ''
        },
        {
            key: '-' + StatusFilterProducQuotationSheet.total_amount,
            label: t('value_high_to_low') || ''
        },
        {
            key: '+' + StatusFilterProducQuotationSheet.total_amount,
            label: t('value_low_to_high') || ''
        },
    ];

    return (
        <WarehosuePrintBillProvider>
            <ProductQuotaionSheetProvider type={type}>
                <BaseList2<ProductPriceQuoteModel, ProductQuotaionSheetContextType>
                    filterDefault={<FilterToolbar />}
                    context={ProductQuotaionSheetContext}
                    renderItem={(item, index) => (
                        <ItemProductPriceQuote key={index} item={item} type={type} />
                    )}
                    label={t('quotation') || ''}
                    dataSort={dataSort}
                />
            </ProductQuotaionSheetProvider>
        </WarehosuePrintBillProvider>
    );
});
