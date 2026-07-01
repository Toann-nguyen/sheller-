import { StatusSortShipping } from 'core-assets';
import { SHIPPING_PROCESSING_TYPE } from 'core-model';
import { ShippingProcessContext, ShippingProcessProvider } from 'core-modules';
import { observer } from 'mobx-react';
import { useTranslation } from 'react-i18next';
import { ListShippingProcess } from './list-scroll-item/list-shipping-process';

interface IProps {
    type: SHIPPING_PROCESSING_TYPE
}
export const ListShippingProcessScreen = observer(({ type }: IProps) => {
    const [t, i18n, ready] = useTranslation('shipping', { keyPrefix: "shipping_process_and_quoting" });
    const dataSort = [
        {
            key: '-' + StatusSortShipping.created_at,
            label: t('created_at_new') || ''
        },
        {
            key: '+' + StatusSortShipping.created_at,
            label: t('created_at_old') || ''
        },
    ];

    return (
        <div className='w-full h-full flex flex-col'>
            <ShippingProcessProvider type={type}>
                <ListShippingProcess
                    dataSort={dataSort}
                    context={ShippingProcessContext}
                />
            </ShippingProcessProvider>
        </div>
    );
});