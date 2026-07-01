import { StatusSortShipping } from 'core-assets';
import { QUOTING_TYPE } from 'core-model';
import { ShippingQuotesContext, ShippingQuotesProvider } from 'core-modules';
import { observer } from 'mobx-react';
import { useTranslation } from 'react-i18next';
import { ListScrollitemReady } from './llist-scroll-item/list-scroll-item-ready';

interface IProps {
    type: QUOTING_TYPE
}


export const ListShippingQuotes = observer(({ type }: IProps) => {
    const [t, i18n, ready] = useTranslation('shipping', { keyPrefix: "shipping_process_and_quoting" });
    const [tList] = useTranslation('shipping');
    const dataSort = [
        {
            key: '-' + StatusSortShipping.created_at,
            label: tList('created_at_new') || ''
        },
        {
            key: '+' + StatusSortShipping.created_at,
            label: tList('created_at_old') || ''
        },
    ];

    return (
        <div className='w-full h-full flex flex-col'>
            <ShippingQuotesProvider type={type}>
                <ListScrollitemReady
                    dataSort={dataSort}
                    context={ShippingQuotesContext}
                    label={t('package') || ''}
                />
            </ShippingQuotesProvider>
        </div>
    );
});


