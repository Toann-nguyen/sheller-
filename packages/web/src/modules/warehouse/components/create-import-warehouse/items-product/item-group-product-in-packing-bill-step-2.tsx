import { PackingWarehouseModelExtend } from "core-server";
import { observer } from "mobx-react";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { ProductItemCheck } from "./items-common/product-item-check";

interface IProps {
    index: number;
    item: PackingWarehouseModelExtend;
}

export const ItemGroupProductCheck = observer(({ index, item }: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });

    return (
        <div className='w-full flex flex-col '>
            <button
                className="flex-none flex flex-col py-2 px-3 bg-gray-50">
                <span className="font-medium">{item.code}</span>
                <span className="text-gray-700 text-xs">{t("created_at_order")}: {moment(item.created_at).format('HH:mm DD/MM/YYYY')}</span>
            </button>
            <div className="w-full border-t border-gray-100 flex flex-col">
                {item.products?.map((obj, i) =>
                    <ProductItemCheck item={obj} key={i} />
                )}
            </div>
        </div>

    );
})
