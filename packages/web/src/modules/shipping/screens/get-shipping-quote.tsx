import { StatusSortShipping } from 'core-assets';
import { ShippingQuoteAutomationsContext, ShippingQuoteAutomationsProvider } from 'core-modules';
import { observer } from 'mobx-react';
import { useTranslation } from 'react-i18next';
import { ListPackageQuotingAutomation } from '../containers/get-shipping-quote-automaiton/list-package-quoting-automation';


export const GetShippingQuoteScreen = observer(() => {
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
    ]
        ;
    return (
        <div className='w-full h-full flex flex-col'>
            <ShippingQuoteAutomationsProvider>
                <ListPackageQuotingAutomation
                    dataSort={dataSort}
                    context={ShippingQuoteAutomationsContext}
                />
            </ShippingQuoteAutomationsProvider>
        </div>
    );

})