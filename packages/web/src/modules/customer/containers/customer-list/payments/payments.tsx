import { PaymentsContext, PaymentsContextType, PaymentsProvider, useContactDetailContext } from "core-modules";
import { IBill } from "core-server";
import { observer } from 'mobx-react';
import { useTranslation } from "react-i18next";
import { BaseList2 } from "src/based/containers/base-list-2";
import { ItemPayment } from "src/modules/customer/components/customers/payments/item-payment";

interface IProps {
}

export const Payments = observer(({ }: IProps) => {
  const { detail } = useContactDetailContext();
  const [t] = useTranslation("payment")

  return (
    <div className="min-h-[300px] relative">
      <PaymentsProvider customer_id={detail?.id!}>
        <BaseList2<IBill, PaymentsContextType>
          // filter={<ShippingFilterContainer />}
          // filterDefault={<ShippingFilterDefaultContainer />}
          // header={<ShippingHeaderContainer context={ShippingContext} />}
          header={null}
          // create={<CreateShippingContainer context={ShippingContext} />}
          renderItem={(item, index) => <ItemPayment item={item} key={index} />}
          context={PaymentsContext}
          label={t('title') || ''}
        // dataSort={dataSort}
        />
      </PaymentsProvider>
    </div>
  );
})
