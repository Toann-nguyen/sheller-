import { DetailTransferProductContext, DetailTransferProductProvider, useDetailTransferContext } from "core-modules"
import { observer } from "mobx-react"
import { useTranslation } from "react-i18next"
import { BaseListLocal } from "src/based/containers/base-list-local"
import { ItemProduct } from "./items/item-product"

export const ListProduct = observer(() => {
    const { detail } = useDetailTransferContext();
    const [t, i18n, ready] = useTranslation('transfer', { keyPrefix: 'create_transfer' });

    return (
        <DetailTransferProductProvider data={detail.items}>
            <BaseListLocal
                context={DetailTransferProductContext}
                renderItem={(item, index) => <ItemProduct item={item} index={index}
                    context={DetailTransferProductContext}
                />}
                label={t('product') || ''}
            />
        </DetailTransferProductProvider>
    )
})
