import { StatusSortWarehouse } from "core-assets";
import { TRANSFER_TYPE, TransferModel } from "core-model";
import { TransferContext, TransferContextType, TransferProvider } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { BaseList2 } from "src/based/containers/base-list-2";
import { ItemTransfer } from "../../components/item-transfer";
import { TransferFilterAdvance } from "./transfer-filter-advance";
import { TransferFilterDefault } from "./transfer-filter-default";
interface IProps {
    type: TRANSFER_TYPE
}
export const ListDataTransfer = observer(({ type }: IProps) => {
    const [t, i18n, ready] = useTranslation('transfer');
    const dataSort = [
        {
            key: '-' + StatusSortWarehouse.created_at,
            label: t('created_at_new') || ''
        },
        {
            key: '+' + StatusSortWarehouse.created_at,
            label: t('created_at_old') || ''
        }
    ];
    return (
        <TransferProvider type={type}>
            <BaseList2<TransferModel, TransferContextType>
                filter={<TransferFilterAdvance />}
                filterDefault={<TransferFilterDefault />}
                context={TransferContext}
                renderItem={(item, index) => <ItemTransfer item={item} key={index} context={TransferContext} />}
                label={t('label_transfer') || ''}
                dataSort={dataSort}
            />
        </TransferProvider>
    );
});