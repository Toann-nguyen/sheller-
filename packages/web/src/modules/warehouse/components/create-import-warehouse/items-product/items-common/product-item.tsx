import { ExportWarehouseModelExtend, ICountingUnit, IQuantityCompound, PackingWarehouseModelExtend, ProductImportExtends } from "core-server";
import { observer } from "mobx-react";
import Barcode from "react-barcode";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { DropdownAddUnit, IValueCountingUnit, IconBase, ImageView } from "web-components";

import { useCreateImportWarehousesContext, useProductImportWarehoueContext } from "core-modules";

interface IProps {
    item: ProductImportExtends;
    parent?: ExportWarehouseModelExtend | PackingWarehouseModelExtend
}

export const ProductItemUnCheck = observer(({ item, parent }: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const { data } = useCreateImportWarehousesContext()
    const { onDeleteItem } = useProductImportWarehoueContext()
    const onDelete = () => {
        parent && onDeleteItem(parent)
    }

    const onDeleteProductInBill = (obj) => {
        if (parent) {
            parent.products = [...parent.products?.filter(x => x != obj) || []];
        }
    }
    const onChangeQuantity = (obj, value) => {
        if (!isNaN(value) && value !== "") {
            obj.quantity = Number(value);
        } else {
            obj.quantity = 1
        }
        return obj.quantity
    }

    const deleteQuantiFromProduct = (itemUnit) => {
        item!.expected_quantity = item?.expected_quantity?.filter(el => el != itemUnit)
    }

    const addUnitComboToProduct = (object: ProductImportExtends, value: IValueCountingUnit) => {
        let newExpectedQty = new IQuantityCompound();
        newExpectedQty.quantity = Number(value.quantity)
        newExpectedQty.unit = value.counting_unit;
        object.expected_quantity = [...object.expected_quantity || [], newExpectedQty]
    }


    const handleDataUnit = (obj: ProductImportExtends): ICountingUnit[] => {
        let dataUnit: ICountingUnit[] = []
        obj.counting_units?.forEach(el => {
            if (!obj.expected_quantity?.find(qtyitem => qtyitem.unit?.id == el.id)) {
                dataUnit.push(el)
            }
        })
        return dataUnit
    }

    return (
        <div className="flex flex-row space-x-2 w-full items-center border-b border-gray-100 px-3 py-2" >
            {item.image_ids && item.image_ids?.length > 0 ?
                <ImageView id={item.image_ids[0]} className="w-16 h-9" />
                :
                <div className="w-16 h-9 flex justify-center items-center">
                    <img src={'/images/logo.png'} />
                </div>
            }
            <div className="flex flex-col flex-1">
                <span className="font-medium">{item.name}</span>
                <span className="text-xs text-gray-700">SKU: {item.sku}</span>
            </div>
            <div className='flex flex-row flex-[0.5] justify-center'>
                <Barcode value={item?.barcode || item.sku || ""} width={1} height={28} displayValue={true} fontSize={10} marginLeft={0} />
            </div>
            <div className="flex-1 text-center flex flex-col">
                <span>{t("quantity")}</span>
                <div className="flex flex-row items-center justify-center space-x-2">
                    <div className="flex flex-col">
                        {item.expected_quantity?.map((itemUnit, index) => (
                            <div className="flex flex-row space-x-1" key={index}>
                                <input className="focus:outline-none border-b w-14 font-medium focus:ring-2 focus:ring-transparent hover:none text-center"
                                    value={itemUnit?.quantity || 1}
                                    onChange={(e) => {
                                        onChangeQuantity(itemUnit, e.target.value)
                                    }}
                                />
                                <span>{itemUnit?.unit?.name}</span>
                                <a className="cursor-pointer"
                                    onClick={() => deleteQuantiFromProduct(itemUnit)} >
                                    <IconBase icon="close-outline" size={16} color={Colors.gray[500]} />
                                </a>
                            </div>
                        ))}
                        {item.errorMinLength && data.isCheckValidate && <span className=' font-normal text-lsm text-red-300'>{t(item.errorMinLength)}</span>}
                        {item.expected_quantity?.length != item.counting_units?.length &&
                            <DropdownAddUnit data={handleDataUnit(item)}
                                onSelect={(value) => addUnitComboToProduct(item, value)}
                            />
                        }
                    </div>
                </div>
            </div>
            {parent?.type_temp == "other" && <a onClick={() => parent?.products?.length == 1 ? onDelete() : onDeleteProductInBill(item)} className="">
                <IconBase icon="delete-outline" size={16} color={Colors.gray[400]} />
            </a>}
        </div>
    );
})
