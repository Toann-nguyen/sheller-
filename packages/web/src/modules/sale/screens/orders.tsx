import classNames from "classnames";
import { SaleOrdersContext, SaleOrdersContextType, useSaleOrdersContext } from "core-modules";
import { IOrder } from "core-server";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { BaseList2 } from "src/based/containers/base-list-2";
import { ItemOrder } from "src/modules/order/components/processing/item-order";

export const ListOrder = observer(() => {
  const [t, i18n, ready] = useTranslation('process_order', { keyPrefix: 'list' });
  const { itemView } = useSaleOrdersContext()
  return (
    <div className={classNames("", { "w-full": !itemView }, { "w-[440px]": itemView })}>
      <BaseList2<IOrder, SaleOrdersContextType>
        // filter={<ShippingFilterContainer />}
        // header={<ShippingHeaderContainer context={ShippingContext} />}
        advanceHeader={<div></div>}
        // create={<CreateShippingContainer context={ShippingContext} />}
        renderItem={(item, index) => <ItemOrder item={item} key={index} />}
        context={SaleOrdersContext}
        label={t('label_orders') || ''}
      />
    </div>
  );
})
