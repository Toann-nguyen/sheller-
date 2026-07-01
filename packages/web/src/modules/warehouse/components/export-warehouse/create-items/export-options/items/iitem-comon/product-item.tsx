import { useCreateExportWarehousesContext } from "core-modules";
import { ICountingUnit, IQuantityExportCompound, ProductExportExtends } from "core-server";
import { observer } from "mobx-react";
import Barcode from "react-barcode";
import { useTranslation } from "react-i18next";
import { IValueCountingUnit, ImageView } from "web-components";

interface IProps {
    item: ProductExportExtends;
}

export const ProductItemUnCheck = observer(({ item }: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const { data } = useCreateExportWarehousesContext()
    const onChangeQuantity = (obj, value) => {
        if (!isNaN(value) && value !== "") {
            obj.quantity = Number(value);
        } else {
            obj.quantity = 1
        }
        return obj.quantity
    }

    const deleteQuantiFromProduct = (itemUnit) => {
        item!.qty_export = item?.qty_export?.filter(el => el != itemUnit)
    }

    const addUnitComboToProduct = (object: ProductExportExtends, value: IValueCountingUnit) => {
        let newExpectedQty = new IQuantityExportCompound();
        newExpectedQty.quantity = Number(value.quantity)
        newExpectedQty.unit = value.counting_unit;
        object.qty_export = [...object.qty_export || [], newExpectedQty]
    }


    const handleDataUnit = (obj: ProductExportExtends): ICountingUnit[] => {
        let dataUnit: ICountingUnit[] = []
        obj.counting_units?.forEach(el => {
            if (!obj.qty_export?.find(qtyitem => qtyitem.unit?.id == el.id)) {
                dataUnit.push(el)
            }
        })
        return dataUnit
    }

    return (
        <div className="flex flex-row space-x-2 w-full items-center border-b px-3 py-2" >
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
                        {item.qty_export?.map((itemUnit, index) => (
                            <div className="flex flex-row space-x-1" key={index}>
                                {/* <input className="focus:outline-none border-b w-14 font-medium focus:ring-2 focus:ring-transparent hover:none text-center"
                                    value={itemUnit?.quantity || 1}
                                    onChange={(e) => {
                                        onChangeQuantity(itemUnit, e.target.value)
                                    }}
                                /> */}
                                <span>{itemUnit?.quantity}</span>
                                <span>{itemUnit?.unit?.name}</span>
                                {/* <a className="cursor-pointer"
                                    onClick={() => deleteQuantiFromProduct(itemUnit)} >
                                    <IconBase icon="close-outline" size={16} color={Colors.gray[500]} />
                                </a> */}
                            </div>
                        ))}
                        {item.errorMinLength && data.isCheckValidate && <span className=' font-normal text-lsm text-red-300'>{t(item.errorMinLength)}</span>}
                        {/* {item.qty_export?.length != item.counting_units?.length &&
                            <DropdownAddUnit data={handleDataUnit(item)}
                                onSelect={(value) => addUnitComboToProduct(item, value)}
                            />
                        } */}
                    </div>
                </div>
            </div>
        </div>
    );
})
