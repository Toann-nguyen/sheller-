import { useCreateImportWarehousesContext, useProductImportWarehoueContext } from "core-modules";
import { ExportWarehouseModelExtend, ICountingUnit, IQuantityCompound, OrderImportwahouseWidthSaleProduct, OrderWarehouseModelExtend, ProductImportExtends } from "core-server";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { DropdownAddUnit, IValueCountingUnit, IconBase, ImageView } from "web-components";

interface IProps {
    index: number
    item: ProductImportExtends
    context?: any;
    parent?: OrderWarehouseModelExtend | ExportWarehouseModelExtend | OrderImportwahouseWidthSaleProduct
}

export const ItemProductDefaultStep1 = observer(({ index, item, context, parent }: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const { data } = useCreateImportWarehousesContext()
    const { onDeleteItem } = useProductImportWarehoueContext()
    const onDelete = () => {
        parent && onDeleteItem(parent)
    }
    const onDeleteProductInBill = (item) => {
        if (parent) {
            parent.products = [...parent?.products?.filter(x => x != item) || []];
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
        <div className="w-full flex flex-col border-b py-1.5 px-3">
            <div className="flex flex-row items-start">
                <span className="w-10">{index + 1}</span>
                <div className="flex-[2] ">
                    <div className="flex flex-col">
                        <div className="flex flex-row space-x-[6px]">
                            {item?.image_ids && item.image_ids?.length > 0 ?
                                <ImageView id={item.image_ids[0]} className="w-[72px] h-[40px]" />
                                :
                                <div className="w-[72px] h-[40px] flex justify-center items-center">
                                    <img src={"/images/logo.png"} className="object-cover" />
                                </div>
                            }
                            <div className="flex flex-col flex-1 text-left">
                                <span className="text-lmd font-medium text-black mb-1">{item?.name}</span>
                                <span className="text-lxs mb-[2px]">SKU: {item?.sku}</span>
                                <span className="text-lxs mb-[2px]">{t("transport_code")}: {"SPV1111111111"}</span>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="flex flex-col flex-1">
                    <span className="text-lxs text-gray-500">{t("exported")}</span>
                    {item?.return_quantity_items?.map((el, index) => (
                        <div key={index} >
                            <span className="text-lmd font-medium text-gray-700">{el?.quantity} {el?.unit?.name}</span>
                        </div>
                    ))}
                </div>
                <div className="flex flex-col flex-[1]">
                    <span className="text-lxs text-gray-500">{t("refund")}</span>
                    <div className="flex flex-row space-x-2">
                        <div className="flex flex-col">
                            {item?.expected_quantity?.map((itemUnit, index) => (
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
                            {item?.errorMinLength && data.isCheckValidate && <span className=' font-normal text-lsm text-red-300'>{t(item.errorMinLength)}</span>}
                            {item?.expected_quantity?.length != item?.counting_units?.length &&
                                <DropdownAddUnit data={handleDataUnit(item)}
                                    onSelect={(value) => addUnitComboToProduct(item, value)}
                                />
                            }
                        </div>
                    </div>
                </div>
                {data.isShowListView && <a onClick={() => parent?.products?.length == 1 ? onDelete() : onDeleteProductInBill(item)} className="">
                    <IconBase icon="delete-outline" size={16} color={Colors.gray[400]} />
                </a>}

            </div>
        </div >
    )
})

