import { EditOrderProductsContext, EditOrderProductsProvider, useEditDetailOrderContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { BaseListLocal } from "src/based/containers/base-list-local";
import { AddProductContainer } from "./add-product-container";
import { HeaderTableProduct } from "./header-table-product";
import { ItemCreateProduct } from "./item-create-product";
import { ToolbarProduct } from "./toolbar-product";

export const SelectProductOrder = observer(() => {
    const { data } = useEditDetailOrderContext();
    const dataView = data!.product_list;

    return (<EditOrderProductsProvider data={dataView} >
        <ProductsContent />
    </EditOrderProductsProvider>
    )
});

export const ProductsContent = observer(() => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_order' });
    const { data } = useEditDetailOrderContext();

    return (
        <div className=" w-full pt-5  ">
            <BaseListLocal
                headerTable={<HeaderTableProduct />}
                context={EditOrderProductsContext}
                renderToolbar={<ToolbarProduct context={EditOrderProductsContext} />}
                renderItem={(item, index) =>
                    <ItemCreateProduct key={index} index={index} item={item} context={EditOrderProductsContext} />}
                createItem={
                    <AddProductContainer context={EditOrderProductsContext} />
                }
                label={t('label_product') || ''}
            />

        </div>
    )
})