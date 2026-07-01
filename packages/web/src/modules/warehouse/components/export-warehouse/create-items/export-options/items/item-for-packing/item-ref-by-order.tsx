import classNames from "classnames";
import { WarehouseExportProductsContext, WarehouseExportProductsContextType, useCreateExportWarehousesContext } from "core-modules";
import { ExportOrderExtends, ExtenSaleOrderItem, ICountingUnit, IQuantityCreateOrder } from "core-server";
import { observer } from "mobx-react";
import moment from "moment";
import { useContext } from "react";
import Barcode from "react-barcode";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IValueCountingUnit, IconBase, ImageView } from "web-components";

interface IProps {
    index: number;
    item: ExportOrderExtends;
}

export const ItemOrderExportPacking = observer(({ index, item }: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const { data } = useCreateExportWarehousesContext()
    const { deleteItemOrder } = useContext(WarehouseExportProductsContext) as WarehouseExportProductsContextType;
    const onDelete = () => {
        deleteItemOrder(item)
    }
    const onChangeQuantity = (obj, value) => {
        if (!isNaN(value)) {
            obj.qty_ordered = Number(value);
        } else {
            obj.qty_ordered = 0;
        }
        return obj.qty_ordered
    }

    const deleteQuantiFromProduct = (saleItem, itemUnit) => {
        saleItem.quantity = saleItem.quantity.filter(el => el != itemUnit)
    }

    const addUnitComboToProduct = (object: ExtenSaleOrderItem, value: IValueCountingUnit) => {
        let newExpectedQty = new IQuantityCreateOrder();
        newExpectedQty.qty_ordered = Number(value.quantity)
        newExpectedQty.counting_unit_id = value.counting_unit.id;
        newExpectedQty.counting_unit_name = value.counting_unit.name;
        object.quantity = [...object.quantity || [], newExpectedQty]
    }


    const handleDataUnit = (obj: ExtenSaleOrderItem): ICountingUnit[] => {
        let dataUnit: ICountingUnit[] = []
        obj.counting_units?.forEach(el => {
            if (!obj.quantity?.find(qtyitem => qtyitem.counting_unit_id == el.id)) {
                dataUnit.push(el)
            }
        })
        return dataUnit
    }

    return (
        <div className={classNames('w-full flex flex-col', { "mt-1": index == 0 })}>
            <div
                className="flex-none flex flex-row justify-between py-2 px-3 bg-gray-50">
                <div className="flex flex-col">
                    <span className="font-medium">#{item.code}</span>
                    <span className="text-gray-700 text-xs">{t("created_at_order")}: {moment(item.created_at).format('HH:mm DD/MM/YYYY')}</span>
                </div>
                <button onClick={onDelete} className="">
                    <IconBase icon="delete-outline" size={16} color={Colors.gray[500]} />
                </button>

            </div>
            <div className="flex flex-row border-t">
                <div className="w-full">
                    {item.sales_order_items?.map((obj, i) =>
                        <div key={i} className="flex flex-row space-x-2 w-full items-start p px-3 py-2 border-b" >
                            {obj.image_ids && obj.image_ids?.length > 0 ?
                                <ImageView id={obj.image_ids[0]} className="w-16 h-9" />
                                :
                                <div className="w-16 h-9 flex justify-center items-center">
                                    <img src={'/images/logo.png'} />
                                </div>
                            }
                            <div className="flex flex-col flex-1">
                                <span className="font-medium">{obj.name}</span>
                                <span className="text-xs text-gray-700">SKU: {obj.sku}</span>
                            </div>
                            <div className='flex flex-row flex-[0.5] justify-center'>
                                <Barcode value={obj?.barcode || obj.sku || ""} width={1} height={28} displayValue={true} fontSize={10} margin={0} />
                            </div>
                            <div className="flex-1 text-center flex flex-col">
                                <span>{t("quantity")}</span>
                                <div className="flex flex-row items-center justify-center space-x-2">
                                    <div className="flex flex-col">
                                        {obj.quantity?.map((itemUnit, index) => (
                                            <div className="flex flex-row space-x-1" key={index}>
                                                {/* <input className="focus:outline-none border-b w-14 font-medium focus:ring-2 focus:ring-transparent hover:none text-center"
                                                    value={itemUnit?.qty_ordered || 0}
                                                    onChange={(e) => {
                                                        onChangeQuantity(itemUnit, e.target.value)
                                                    }}
                                                /> */}
                                                <span>{itemUnit?.qty_ordered} {itemUnit?.counting_unit_name}</span>
                                                {/* <a className="cursor-pointer"
                                                    onClick={() => deleteQuantiFromProduct(obj, itemUnit)} >
                                                    <IconBase icon="close-outline" size={16} color={Colors.gray[500]} />
                                                </a> */}
                                            </div>
                                        ))}
                                        {obj.errorMinLength && data.isCheckValidate && <span className=' font-normal text-lsm text-red-300'>{t(obj.errorMinLength)}</span>}
                                        {/* {obj.quantity?.length != obj.counting_units?.length &&
                                            <DropdownAddUnit data={handleDataUnit(obj)}
                                                onSelect={(value) => addUnitComboToProduct(obj, value)}
                                            />
                                        } */}
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
})
