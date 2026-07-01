import classNames from "classnames";
import { useProductImportWarehoueContext } from "core-modules";
import { PackingWarehouseModelExtend } from "core-server";
import { observer } from "mobx-react";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
import { ProductItemUnCheck } from "./items-common/product-item";

interface IProps {
    index: number;
    item: PackingWarehouseModelExtend;
}

export const ItemGroupProductUnCheck = observer(({ index, item }: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const { onDeleteItem } = useProductImportWarehoueContext()
    return (
        <div className={classNames('w-full flex flex-col', { 'mt-1': index == 0 })}>
            <div
                className="flex-none flex flex-row justify-between py-2 px-3 bg-gray-50">
                <div className="flex flex-col">
                    <span className="font-medium">{item.code}</span>
                    <span className="text-gray-700 text-xs">{t("created_at_order")}: {moment(item.created_at).format('HH:mm DD/MM/YYYY')}</span>
                </div>
                <button onClick={(e) => {
                    onDeleteItem(item);
                    e.stopPropagation()
                }} className="">
                    <IconBase icon="delete-outline" size={16} color={Colors.gray[500]} />
                </button>

            </div>
            <div className="w-full border-t border-gray-100 flex flex-col">
                {item.products?.map((obj, i) =>
                    <ProductItemUnCheck key={i} item={obj} />
                )}
            </div>
        </div>
    );
})
