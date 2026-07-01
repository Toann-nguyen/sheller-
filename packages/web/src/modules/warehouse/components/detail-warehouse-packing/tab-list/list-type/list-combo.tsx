import { WarehouseDetailPackingProductsContext, WarehouseDetailPackingProductsProvider, useDetailPackingWarehousesContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { BaseListLocal } from "src/based/containers/base-list-local";
import { ItemComboPackingStep5 } from "src/modules/warehouse/components/warehouse-packing/create-warehouse-packing/item-packing-in-combo/item-combo-packing-step5";
interface IProps {

}
export const ListCombo = observer(({ }: IProps) => {
    const { detail } = useDetailPackingWarehousesContext()
    const [t, i18n, ready] = useTranslation('warehouse-packing', { keyPrefix: 'create_packing' });

    return <WarehouseDetailPackingProductsProvider
        data={detail.dataComboProduct}>
        <BaseListLocal
            label={t('product') || ''}
            context={WarehouseDetailPackingProductsContext}
            renderItem={(item, index) => {
                if (detail.step === 5) {
                    return <ItemComboPackingStep5 item={item} key={index} />

                }
                return <div></div>
            }}

        />
    </WarehouseDetailPackingProductsProvider>
})