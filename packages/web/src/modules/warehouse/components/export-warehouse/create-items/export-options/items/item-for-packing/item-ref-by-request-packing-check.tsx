import { WarehouseExportPackingExtend, WarehouseResquestPackingExtend } from "core-server";
import { observer } from "mobx-react";
import moment from "moment";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ProductItemCheckPacking } from "../iitem-comon/product-item-check-packing";

interface IProps {
    index: number;
    item: WarehouseResquestPackingExtend | WarehouseExportPackingExtend;
    type: "packing" | "request_packing";
}

export const ItemRefByRequestPackingCheck = observer(({ index, item, type }: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const [isShow, setShow] = useState(true);

    return (
        <div className='w-full flex flex-col' onClick={() => {
            window.eventEmiter.emit('hide_menu');
        }}>
            <div
                className="flex-none flex flex-col py-2 px-3 bg-gray-50">
                <span className="font-medium">{item.code}</span>
                <span className="text-gray-700 text-xs">{t("created_at_order")}: {moment(item.created_at).format('HH:mm DD/MM/YYYY')}</span>
            </div>
            <div className="flex flex-col w-full">
                <div className="w-full border-t">
                    {item.products?.map((obj, i) =>
                        <ProductItemCheckPacking type={type} item={obj} key={i} />
                    )}
                </div>
            </div>
        </div>
    );
})
