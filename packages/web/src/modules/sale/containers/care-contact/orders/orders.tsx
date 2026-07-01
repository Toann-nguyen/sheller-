import { SaleOrdersContext, SaleOrdersContextType, SaleOrdersProvider, useContactDetailContext } from "core-modules";
import { IOrder, OrderType } from "core-server";
import { observer } from 'mobx-react';
import { useTranslation } from "react-i18next";
import { BaseList2 } from "src/based/containers/base-list-2";
import { ItemOrder } from "src/modules/sale/components/orders/item-order";

interface IProps {
}

export const Orders = observer(({ }: IProps) => {
  const { detail } = useContactDetailContext();
  const [t, i18n, ready] = useTranslation('order', { keyPrefix: 'list' });

  return (
    <div className="min-h-[300px] relative">
      <SaleOrdersProvider lead_id={detail?.id!} type={OrderType.ALL}>
        <BaseList2<IOrder, SaleOrdersContextType>
          // filter={<ShippingFilterContainer />}
          // filterDefault={<ShippingFilterDefaultContainer />}
          // header={<ShippingHeaderContainer context={ShippingContext} />}
          header={null}
          // create={<CreateShippingContainer context={ShippingContext} />}
          renderItem={(item, index) => <ItemOrder item={item} key={index} />}
          context={SaleOrdersContext}
          label={t('label_orders') || ''}
        // dataSort={dataSort}
        />
      </SaleOrdersProvider>
    </div>
  );
})
