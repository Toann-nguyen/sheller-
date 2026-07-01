import { StatusFilterProducQuotationSheet } from 'core-assets';
import { APPROVE_PRODUCT_QUOTE_SHEET_TYPE, ApproveReqTransferWarehouseModel } from 'core-model';
import { ApproveProductQuoteContext, ApproveProductQuotesProvider, ApproveReqTransferWarehouseContextType } from 'core-modules';
import { observer } from 'mobx-react';
import { useTranslation } from 'react-i18next';
import { BaseList2 } from 'src/based/containers/base-list-2';
import { ItemProductPriceQuote } from '../../components/approve-product-quote/item-product-price-quote';
import { ApproveProductQuoteAdvanceSort } from './advance-header';
import { ProductQuoteFilterAdvance } from './filter/filter-advance';
import { FilterDefaultProductQuote } from './filter/filter-approve-product-quote';
import { ListToolbar } from './filter/filter-toolbar-custom';

interface IProps {
    type: APPROVE_PRODUCT_QUOTE_SHEET_TYPE
}

export const ListApproveProductQuote = observer(({ type }: IProps) => {
    const [t, i18n, ready] = useTranslation('product_price_quote');
    const dataSort = [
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
        <ApproveProductQuotesProvider type={type}>
            <BaseList2<ApproveReqTransferWarehouseModel, ApproveReqTransferWarehouseContextType>
                filterDefault={<FilterDefaultProductQuote />}
                filter={<ProductQuoteFilterAdvance />}
                renderItem={(item, index) => <ItemProductPriceQuote context={ApproveProductQuoteContext} item={item} key={index} />}
                context={ApproveProductQuoteContext}
                label={t('quotation') || ''}
                filterToobarCustom={<ListToolbar />}
                advanceHeader={<ApproveProductQuoteAdvanceSort
                    dataSort={dataSort}
                />}
                dataSort={dataSort}
            />
        </ApproveProductQuotesProvider>
    )
})
