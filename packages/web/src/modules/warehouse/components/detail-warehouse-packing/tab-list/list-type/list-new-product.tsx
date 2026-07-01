import { WarehouseDetailPackingProductsContext, WarehouseDetailPackingProductsProvider, useDetailPackingWarehousesContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { BaseListLocal } from "src/based/containers/base-list-local";
import { ItemNewProductPackingStep5 } from "src/modules/warehouse/components/warehouse-packing/create-warehouse-packing/item-packing-in-new-product/item-new-product-packing-step5";
interface IProps {
}
export const ListNewProduct = observer(({ }: IProps) => {
    const { detail } = useDetailPackingWarehousesContext()
    const [t, i18n, ready] = useTranslation('warehouse-packing', { keyPrefix: 'create_packing' });
    return <WarehouseDetailPackingProductsProvider
        data={detail.dataNewProduct}
    >
        <BaseListLocal
            context={WarehouseDetailPackingProductsContext}
            renderItem={(item, index) => {
                if (detail.step === 5) {
                    return <ItemNewProductPackingStep5 item={item} key={index} />
                }
                return null;
            }
            }
            label={t('product') || ''}
        />
    </WarehouseDetailPackingProductsProvider>
})