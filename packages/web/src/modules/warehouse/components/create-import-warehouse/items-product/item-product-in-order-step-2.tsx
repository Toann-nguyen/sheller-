import classNames from "classnames";
import { OrderImportwahouseWidthSaleProduct } from "core-server";
import { observer } from "mobx-react";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { ItemProductDefaultStep2 } from "./items-default/item-product-default-step2";

interface IProps {
    index: number;
    item: OrderImportwahouseWidthSaleProduct;
    context?: any;
}

export const ItemProductInOrderStep2 = observer(({ index, item, context }: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const onChangeQuantity = (obj, value) => {
        if (!isNaN(value)) {
            obj.real_qty_import = value
        } else {
            obj.real_qty_import = 0
        }
    }

    return (
        <div onClick={() => window.eventEmiter.emit('hide_menu')}
            className={classNames('w-full flex flex-col')}>
            <div className="flex flex-row items-center border-b px-3 h-12 flex-none bg-gray-50">
                <div className="w-3/12 flex flex-col py-2 ">
                    <span className="font-medium">#{item.code}</span>
                    <span className="text-gray-700 text-xs">{t("created_at_order")}: {moment(item.created_at).format('HH:mm DD/MM/YYYY')}</span>
                </div>
                <div className=" flex flex-col">
                    <span className="text-gray-700 text-lmd">{t("receiver")}: {item.buyer_name}</span>
                    <span className="text-gray-700 text-lmd">{t("address")}: {item.buyer_address}</span>
                </div>
            </div>
            <div className="flex flex-col space-y-1">
                {item.products?.map((obj, i) =>
                    <ItemProductDefaultStep2
                        key={i}
                        index={i}
                        item={obj}
                    />
                )}
            </div>
        </div >
    );
})
