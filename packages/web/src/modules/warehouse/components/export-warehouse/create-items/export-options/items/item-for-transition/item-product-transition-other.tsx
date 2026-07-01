import { useCreateExportWarehousesContext } from "core-modules";
import { ICountingUnit, IQuantityExportCompound, ProductExportExtends, WarehouseTransferModelExtend } from "core-server";
import { observer } from "mobx-react";
import Barcode from "react-barcode";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { DropdownAddUnit, IValueCountingUnit, IconBase, ImageView } from "web-components";

interface IProps {
    index: number;
    item: WarehouseTransferModelExtend;
    products: ProductExportExtends[];
}

export const ItemProductTransitionOtherExport = observer(({ products, index, item }: IProps) => {

    // const [, updateState] = React.useState<any>();
    // const forceUpdate = React.useCallback(() => updateState({}), []);
    const { data } = useCreateExportWarehousesContext()
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const onDelete = (obj) => {
        if (item.items?.length == 1) {
            onRomveItemOtherFromTransferList()
        } else {
            item.items = [...item.items?.filter(x => x != obj) || []];
            // forceUpdate();
        }
    }
    const onRomveItemOtherFromTransferList = () => {
        data.data_transfer = data.data_transfer?.filter(x => x.type_temp != 'other');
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
            if (!obj.qty_export?.find(qtyitem => qtyitem.unit == el)) {
                dataUnit.push(el)
            }
        })
        console.log(obj)
        return dataUnit
    }


    return (
        <div className="w-full flex flex-col">
            <div className="flex flex-row justify-between items-center border-b  px-3 h-12 flex-none bg-gray-50">
                <div className="flex-none flex flex-col py-2 ">
                    <span className="font-medium">{t("other_product")}</span>
                </div>
            </div>
            <div className="flex flex-col space-y-1">
                {item.items?.map((obj, i) =>
                    <div key={i} className="flex flex-row space-x-2 w-full items-center border-b px-3 py-2" >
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
                            <Barcode value={obj?.barcode || obj.sku || ""} width={1} height={28} displayValue={true} fontSize={10} marginLeft={0} />
                        </div>
                        <div className="flex-1 text-center flex flex-col">
                            <span>{t("quantity")}</span>
                            <div className="flex flex-col items-center justify-center space-x-2">
                                {obj?.qty_export?.map((itemUnit, i) => (
                                    <QuantityExport key={i} itemQty={itemUnit} parent={obj} />)
                                )}
                                {obj.errorMinLength && data.isCheckValidate && <span className=' font-normal text-lsm text-red-300'>{t(obj.errorMinLength)}</span>}

                                {obj.qty_export?.length != obj.counting_units?.length &&
                                    <DropdownAddUnit data={handleDataUnit(obj)}
                                        onSelect={(value) => addUnitComboToProduct(obj, value)}
                                    />
                                }
                            </div>
                        </div>
                        <button onClick={() => onDelete(obj)}>
                            <IconBase icon="delete-outline" size={16} color={Colors.gray[500]} />
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
})

interface IQuantityExport {
    itemQty?: IQuantityExportCompound
    parent?: ProductExportExtends
}

const QuantityExport = observer(({ itemQty, parent }: IQuantityExport) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const { data } = useCreateExportWarehousesContext()
    const onChangeQuantity = (obj, value) => {
        if (!isNaN(value)) {
            obj.quantity = Number(value);
        } else {
            obj.quantity = 0;
        }
        return obj.quantity
    }

    const deleteQuantiFromProduct = () => {
        parent!.qty_export = parent?.qty_export?.filter(el => el != itemQty)
    }

    return (
        <div className="flex flex-row space-x-1 items-center ">
            <input className="focus:outline-none border-b w-14 font-medium focus:ring-2 focus:ring-transparent hover:none text-center"
                value={itemQty?.quantity}
                onChange={(e) => {
                    onChangeQuantity(itemQty, e.target.value)
                }}
            />
            <span>{itemQty?.unit?.name}</span>
            <a className="cursor-pointer"
                onClick={() => deleteQuantiFromProduct()} >
                <IconBase icon="close-outline" size={16} color={Colors.gray[500]} />
            </a>
        </div>
    )
})