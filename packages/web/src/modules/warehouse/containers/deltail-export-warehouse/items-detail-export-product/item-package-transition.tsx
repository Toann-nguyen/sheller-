import classNames from "classnames";
import { WarehouseTransferModelExtend } from "core-server";
import { observer } from "mobx-react";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { ItemPackageStep3 } from "src/modules/warehouse/components/export-warehouse/create-items/export-options/items/item-for-transition/item-package-step3";

interface IProps {
    index: number;
    item: WarehouseTransferModelExtend;
}

export const ItemPackageTransition = observer(({ index, item }: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });

    return (
        <div className={classNames('w-full flex flex-col', { "mt-1": index == 0 })}>
            {item.type_temp === 'other' ?
                <div className="flex-none flex flex-row items-center px-3 py-2 bg-gray-50 border-b h-12">
                    <span className="font-medium">{t("other_product")}</span>
                </div>
                :
                <div className="flex-none flex flex-col py-2 w-full border-b px-3 bg-gray-50">
                    <span className="font-medium">{item.code}</span>
                    <span className="text-gray-700 text-xs">{t("created_at_order")}: {moment(item.created_at).format('HH:mm DD/MM/YYYY')}</span>
                </div>
            }
            <div className="flex flex-col">
                {item.items?.map((obj, i) =>
                    <ItemPackageStep3 index={i} item={obj} key={i} />
                )}
            </div>
        </div>
    );
})
