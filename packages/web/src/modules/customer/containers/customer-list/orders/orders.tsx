import { CustomerOrderFilterType, CustomerOrdersContext, CustomerOrdersProvider, useContactDetailContext } from "core-modules";
import { IOrder, OrderType } from "core-server";
import { observer } from 'mobx-react';
import { useTranslation } from "react-i18next";
import { BaseList2 } from "src/based/containers/base-list-2";
import { ItemOrder } from "src/modules/customer/components/orders/item-order";

interface IProps {
}

export const Orders = observer(({ }: IProps) => {
  const { detail } = useContactDetailContext();
  const [t, i18n, ready] = useTranslation('order', { keyPrefix: 'list' });

  return (
    <div className="min-h-[300px] relative">
      <CustomerOrdersProvider customer_id={detail?.id!} type={OrderType.ALL}>
        <BaseList2<IOrder, CustomerOrderFilterType>
          // filter={<ShippingFilterContainer />}
          // filterDefault={<ShippingFilterDefaultContainer />}
          // header={<ShippingHeaderContainer context={ShippingContext} />}
          header={null}
          // create={<CreateShippingContainer context={ShippingContext} />}
          renderItem={(item, index) => <ItemOrder item={item} key={index} />}
          context={CustomerOrdersContext}
          label={t('label_orders') || ''}
        // dataSort={dataSort}
        />
      </CustomerOrdersProvider>
    </div>
  );
})
