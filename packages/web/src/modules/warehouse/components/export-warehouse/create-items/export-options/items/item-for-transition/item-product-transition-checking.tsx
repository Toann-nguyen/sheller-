import { WarehouseTransferModelExtend } from "core-server";
import { observer } from "mobx-react";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { ProductItemCheck } from "../iitem-comon/product-item-check";
interface IProps {
    index: number;
    item: WarehouseTransferModelExtend;
}

export const ItemProductTransitionChecking = observer(({ index, item }: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });

    return (
        <div className='w-full flex flex-col'>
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
            <div className="flex flex-col w-full">
                <div className="flex flex-row">
                    <div className="w-full">
                        {item.items?.map((obj, i) =>
                            <ProductItemCheck item={obj} key={i} />
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
})