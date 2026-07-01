import { StatusSortrOrderProcess } from "core-assets";
import { PaymentsContext, PaymentsContextType, PaymentsProvider, useContactDetailContext } from "core-modules";
import { IBill } from "core-server";
import { observer } from 'mobx-react';
import { useTranslation } from "react-i18next";
import { BaseList2 } from "src/based/containers/base-list-2";
import { ItemPayment } from "src/modules/sale/components/payments/item-payment";
import { BillFilterDefault } from "../containers/bill/filter-default";

interface IProps {
}

export const BillsScreen = observer(({ }: IProps) => {
    const { detail } = useContactDetailContext();
    const [t] = useTranslation("payment")
    const dataSort = [
        {
            key: '-' + StatusSortrOrderProcess.created_at,
            label: t('created_at_new') || ''
        },
        {
            key: '+' + StatusSortrOrderProcess.created_at,
            label: t('created_at_old') || ''
        },
        {
            key: '-' + StatusSortrOrderProcess.payment_date,
            label: t('payment_at_new') || ''
        },
        {
            key: '+' + StatusSortrOrderProcess.payment_date,
            label: t('payment_at_old') || ''
        }
    ];
    return (
        <div className="w-full h-full">
            <PaymentsProvider>
                <BaseList2<IBill, PaymentsContextType>
                    // filter={<ShippingFilterContainer />}
                    filterDefault={<BillFilterDefault />}
                    // header={<ShippingHeaderContainer context={ShippingContext} />}
                    header={null}
                    // create={<CreateShippingContainer context={ShippingContext} />}
                    renderItem={(item, index) => <ItemPayment item={item} key={index} />}
                    context={PaymentsContext}
                    label={t('title') || ''}
                    dataSort={dataSort}
                />
            </PaymentsProvider>
        </div>
    );
})
