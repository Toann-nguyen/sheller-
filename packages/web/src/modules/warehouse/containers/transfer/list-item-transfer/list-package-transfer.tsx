import { TransferProductContext, TransferProductProvider, useCreateTrasferContext } from "core-modules"
import { observer } from "mobx-react"
import { useTranslation } from "react-i18next"
import { BaseListLocal } from "src/based/containers/base-list-local"
import { TransferPackageItem } from "src/modules/warehouse/components/transfer/transfer-package-item"
import { AddPackageContainer } from "./add-package-container"
import { ToolbarPackage } from "./toolbar-package"



export const ListPackageTransfer = observer(() => {
    const { data } = useCreateTrasferContext();
    const [t, i18n, ready] = useTranslation('transfer', { keyPrefix: 'create_transfer' });

    return (
        <TransferProductProvider data={data.packages}>
            <BaseListLocal
                context={TransferProductContext}
                renderToolbar={<ToolbarPackage context={TransferProductContext} />}
                renderItem={(item, index) => <TransferPackageItem item={item} index={index} context={TransferProductContext} />}
                label={t('package') || ''}
                createItem={
                    <AddPackageContainer context={TransferProductContext} />
                }
            />
        </TransferProductProvider>
    )
})
