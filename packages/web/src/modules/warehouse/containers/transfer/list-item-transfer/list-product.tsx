import { TRANSFER_STATUS } from "core-model"
import { TransferProductContext, TransferProductProvider, useCreateTrasferContext } from "core-modules"
import { observer } from "mobx-react"
import { useTranslation } from "react-i18next"
import { BaseListLocal } from "src/based/containers/base-list-local"
import { TransferProductItem } from "src/modules/warehouse/components/transfer/transfer-product-item"
import { AddProductContainer } from "./add-product-container"
import { ToolbarProduct } from "./toolbar-product"



export const ListProductTransfer = observer(() => {
    const { data } = useCreateTrasferContext();
    const [t, i18n, ready] = useTranslation('transfer', { keyPrefix: 'create_transfer' });

    return (
        <TransferProductProvider data={data.items}>
            <BaseListLocal
                context={TransferProductContext}
                renderToolbar={TRANSFER_STATUS.STATUS_DRAFT && <ToolbarProduct context={TransferProductContext} warehouseId={data.from_warehouse?.id} />}
                renderItem={(item, index) => <TransferProductItem item={item} index={index}
                    context={TransferProductContext}
                />}
                label={t('product') || ''}
                createItem={
                    <AddProductContainer context={TransferProductContext} />
                }
            />
        </TransferProductProvider>
    )
})
