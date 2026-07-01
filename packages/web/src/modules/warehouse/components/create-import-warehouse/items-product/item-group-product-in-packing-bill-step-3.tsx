import classNames from "classnames";
import { PackingWarehouseModelExtend } from "core-server";
import { observer } from "mobx-react";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { ProductItemDone } from "./items-common/product-item-done";

interface IProps {
    index: number;
    item: PackingWarehouseModelExtend;
}

export const ItemGroupProductDone = observer(({ index, item }: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });

    return (
        <div className={classNames('w-full flex flex-col', { 'mt-1': index == 0 })}>
            <button
                className="flex-none flex flex-col px-3 py-2 bg-gray-50">
                <span className="font-medium">{item.code}</span>
                <span className="text-gray-700 text-xs">{t("created_at_order")}: {moment(item.created_at).format('HH:mm DD/MM/YYYY')}</span>
            </button>
            <div className="flex flex-col border-t border-gray-100 w-full">
                {item.products?.map((obj, i) =>
                    <ProductItemDone index={i} item={obj} key={i} />
                )}
            </div>
        </div>
    );
})

