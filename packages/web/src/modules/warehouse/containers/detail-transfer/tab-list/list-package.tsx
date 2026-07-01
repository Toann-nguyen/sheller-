import { DetailTransferProductContext, DetailTransferProductProvider, useDetailTransferContext } from "core-modules"
import { observer } from "mobx-react"
import { useTranslation } from "react-i18next"
import { BaseListLocal } from "src/based/containers/base-list-local"
import { TransferPackageItem } from "src/modules/warehouse/components/transfer/transfer-package-item"


export const ListPackages = observer(() => {
    const {detail} = useDetailTransferContext()
    const [t, i18n, ready] = useTranslation('transfer', { keyPrefix: 'create_transfer' });

    return (
        <DetailTransferProductProvider data={detail.packages}>
            <BaseListLocal
                context={DetailTransferProductContext}
                renderItem={(item, index) => <TransferPackageItem item={item} index={index} context={DetailTransferProductContext} />}
                label={t('package') || ''}
            />
        </DetailTransferProductProvider>
    )
})
