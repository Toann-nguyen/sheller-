import { REFERENCE_SUBTAB } from "core-model";
import { useCreateExportWarehousesContext } from "core-modules";
import { WarehouseExportPackingExtend, WarehouseResquestPackingExtend } from "core-server";
import { observer } from "mobx-react";
import moment from "moment";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ProductItemCheckPackingAtStep2 } from "./product-item-check-packing";
import { ProductItemCheckPackingForOrderAtStep2 } from "./product-item-check-packing-for-order";

interface IProps {
    index: number;
    item: WarehouseResquestPackingExtend | WarehouseExportPackingExtend;
    type: "packing" | "request_packing";
}

export const ItemRefByPackingCheck = observer(({ index, item, type }: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const [isShow, setShow] = useState(true);
    const {data} = useCreateExportWarehousesContext()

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
                    {data.reference_subtab != REFERENCE_SUBTAB.PACKING_REASON_TYPE_ORDER  &&  item.products?.map((obj, i) =>
                        <ProductItemCheckPackingAtStep2 item={obj} key={i} />
                    )}
                    { data.reference_subtab == REFERENCE_SUBTAB.PACKING_REASON_TYPE_ORDER && item.products?.map((obj, i) =>
                        <ProductItemCheckPackingForOrderAtStep2 item={obj} key={i} />
                    )}
                </div>
            </div>
        </div>
    );
})
