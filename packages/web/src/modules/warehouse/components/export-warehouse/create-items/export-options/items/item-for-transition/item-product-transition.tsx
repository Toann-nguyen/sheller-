import { WarehouseExportProductsContext, WarehouseExportProductsContextType, useCreateExportWarehousesContext } from "core-modules";
import { WarehouseTransferModelExtend } from "core-server";
import { observer } from "mobx-react";
import moment from "moment";
import { useContext } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
import { ProductItemUnCheck } from "../iitem-comon/product-item";

interface IProps {
    index: number;
    item: WarehouseTransferModelExtend;
}

export const ItemProductTransitionExport = observer(({ index, item }: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const { deleteItemBillTransfer } = useContext(WarehouseExportProductsContext) as WarehouseExportProductsContextType;
    const { data } = useCreateExportWarehousesContext()
    const onDelete = () => {
        deleteItemBillTransfer(item)
    }
    return (
        <div className="w-full flex flex-col">
            <div className="flex flex-row justify-between items-center px-3 h-12 flex-none bg-gray-50 border-b">
                <div className="flex-none flex flex-col py-2 ">
                    <span className="font-medium">{item.code}</span>
                    <span className="text-gray-700 text-xs">{t("created_at_order")}: {moment(item.created_at).format('HH:mm DD/MM/YYYY')}</span>
                </div>
                <button onClick={onDelete} className="">
                    <IconBase icon="delete-outline" size={16} color={Colors.gray[500]} />
                </button>
            </div>
            <div className="w-full">
                {item.items?.map((obj, i) =>
                    <ProductItemUnCheck key={i} item={obj} />
                )}
            </div>
        </div>
    );
})
