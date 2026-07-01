import { StatusSortWarehouse } from "core-assets";
import { TransferModel } from "core-model";
import { MutipleSelectTransferBillConctext, MutipleSelectTransferBillType } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { BaseList2 } from "src/based/containers/base-list-2";
import { ItemTransition } from "./item-transition";

export const ListTransition = observer(() => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'modal_transfer' });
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
        <BaseList2<TransferModel, MutipleSelectTransferBillType>
            context={MutipleSelectTransferBillConctext}
            label={t("label_list") || ''}
            dataSort={dataSort}
            renderItem={(item, index) => (
                <ItemTransition
                    item={item} key={index}
                    context={MutipleSelectTransferBillConctext}
                />
            )} />
    )
});