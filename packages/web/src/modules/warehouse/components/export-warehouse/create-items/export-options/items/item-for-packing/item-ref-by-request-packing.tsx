import classNames from "classnames";
import { REFERENCE_TYPE } from "core-model";
import { WarehouseExportProductsContext, WarehouseExportProductsContextType, useCreateExportWarehousesContext } from "core-modules";
import { WarehouseExportPackingExtend, WarehouseResquestPackingExtend } from "core-server";
import { observer } from "mobx-react";
import moment from "moment";
import { useContext, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
import { ProductItemUnCheck } from "../iitem-comon/product-item";

interface IProps {
    index: number;
    item: WarehouseResquestPackingExtend | WarehouseExportPackingExtend;
}

export const ItemRefByRequestPacking = observer(({ index, item }: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const { data } = useCreateExportWarehousesContext()
    const { deleteItemRequestPacking, deleteItemPackingBill, } = useContext(WarehouseExportProductsContext) as WarehouseExportProductsContextType;
    const [isShow, setShow] = useState(true);
    const onDelete = () => {
        if (data.reference_type.includes(REFERENCE_TYPE.REFERENCE_TYPE_REQUEST_PACKING)) {
            deleteItemRequestPacking(item)
        }
        if (data.reference_type.includes(REFERENCE_TYPE.REFERENCE_TYPE_PACKING)) {
            deleteItemPackingBill(item)
        }
    }
    return (
        <div className={classNames('w-full flex flex-col', { "mt-1": index == 0 })}>
            <div
                className="flex flex-row justify-between py-2 px-3 bg-gray-50">
                <div className="flex flex-col">
                    <span className="font-medium">{item.code}</span>
                    <span className="text-gray-700 text-xs">{t("created_at_order")}: {moment(item.created_at).format('HH:mm DD/MM/YYYY')}</span>
                </div>
                <button onClick={(e) => {
                    onDelete();
                    e.stopPropagation()
                }} className="">
                    <IconBase icon="delete-outline" size={16} color={Colors.gray[500]} />
                </button>

            </div>
            <div className="flex flex-col w-full">
                <div className="w-full border-t">
                    {item.products?.map((obj, i) =>
                        <ProductItemUnCheck key={i} item={obj} />
                    )}
                </div>
            </div>
        </div>
    );
})
