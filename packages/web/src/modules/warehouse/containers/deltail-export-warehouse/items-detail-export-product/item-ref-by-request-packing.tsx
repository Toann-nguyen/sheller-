import { WarehouseExportPackingExtend, WarehouseResquestPackingExtend } from "core-server";
import { observer } from "mobx-react";
import moment from "moment";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ProductItemDone } from "src/modules/warehouse/components/export-warehouse/create-items/export-options/items/iitem-comon/product-item-done";
import { CollapseExtend } from "web-components";


interface IProps {
    index: number;
    item: WarehouseResquestPackingExtend | WarehouseExportPackingExtend;
}

export const ItemRefByRequestPacking = observer(({ index, item }: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const [isShow, setShow] = useState(true);

    return (
        <div className='w-full flex flex-col'>
            <button onClick={() => setShow(!isShow)}
                className="flex-none flex flex-col px-3 py-2 bg-gray-50 mt-1">
                <span className="font-medium">{item.code}</span>
                <span className="text-gray-700 text-xs">{t("created_at_order")}: {moment(item.created_at).format('HH:mm DD/MM/YYYY')}</span>
            </button>
            <CollapseExtend isOpen={isShow}>
                <div className="flex flex-row border-t">
                    <div className="w-full">
                        {item.products?.map((obj, i) =>
                            <ProductItemDone index={i} item={obj} key={i} />
                        )}
                    </div>
                </div>
            </CollapseExtend>
        </div>
    );
})

