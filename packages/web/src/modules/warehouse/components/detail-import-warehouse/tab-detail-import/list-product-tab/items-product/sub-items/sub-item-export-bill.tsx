import classNames from "classnames";
import { INVENTORY_IMPORT_STATUS } from "core-model";
import { useDetailImportWarehousesContext } from "core-modules";
import { ExportWarehouseModelExtend, IQuantityCompound, ProductImportExtends } from "core-server";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { DropdownSelectUnits1 } from "src/based/containers/dropdown-select-unit1";
import { Colors } from "web-assets";
import { CheckBox, IconBase, ImageView } from "web-components";

interface IProps {
    item: ProductImportExtends
    parent: ExportWarehouseModelExtend
    index: number
}


export const SubItemExportBill = observer(({ parent, item, index }: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const { detail } = useDetailImportWarehousesContext();

    return (
        <div className={classNames("w-full flex flex-row border-b py-3 ",
        )}>
            <div className="w-[65px] flex flex-row items-start justify-center">
                {detail.step == INVENTORY_IMPORT_STATUS.STATUS_FINISHED ?
                    null
                    : <CheckBox checked={item?.selected} disabled />
                }
            </div>
            <div className="w-4/12 flex-none pr-4">
                <div className="flex flex-col">
                    <div className="flex flex-row space-x-[6px]">
                        {item.image_ids && item.image_ids?.length > 0 ?
                            <ImageView id={item.image_ids[0]} className="w-16 h-9" />
                            :
                            <div className="w-16 h-9 flex justify-center items-center">
                                <img src={"/images/logo.png"} className="object-cover" />
                            </div>
                        }
                        <div className="flex flex-col w-full text-left">
                            <span className="text-lmd font-medium text-black mb-1">{item.name}</span>
                            <span className="text-lxs mb-[2px]">SKU: {item.sku}</span>
                            <span className="text-lxs mb-[2px]">{t('barcode')}: {item.barcode}</span>
                        </div>
                    </div>
                </div>
            </div>
            <div className="w-2/12 flex-none  flex flex-col ">
                <span className="text-xs text-gray-500">{t("import_expected")}</span>
                {item.expected_quantity.map((el, index) => (
                    <div key={index} className="flex flex-row space-x-2">
                        <span className="text-md font-medium text-black">{el.quantity}</span>
                        <span className="text-md font-medium text-black">{el.unit?.name}</span>
                    </div>
                ))}
            </div>
            <div className="w-5/12   flex flex-col   ">
                <span className="text-xs text-gray-500">{t("real_quantity_importted")}</span>
                <div className="w-full flex flex-row ">
                    <div className="flex flex-col flex-[2] space-y-1">
                        {item?.real_quanity?.map((realItem, i) => (
                            <RealQuantity key={i} item={realItem} parent={item} />
                        ))
                        }
                    </div>

                    <div className="flex-[3] min-h-[42px] ">
                        <input
                            disabled
                            value={item.quality || ""}
                            className=" focus:outline-none bg-transparent w-full"
                        />

                    </div>
                </div>
            </div>
        </div>
    )
})



interface IRealQuantityProps {
    item: IQuantityCompound
    parent: ProductImportExtends
}

export const RealQuantity = observer(({ item, parent }: IRealQuantityProps) => {
    return (
        <div className="flex flex-col space-y-1">
            <div className="flex flex-row space-x-1">
                <input className="text-md font-medium text-black focus-within:outline-none border-b w-10 text-center"
                    value={item.quantity}
                    disabled
                />
                <DropdownSelectUnits1
                    disabled
                    value={item.unit?.name}
                />

                <a className='cursor-pointer group2-hover:block group2-focus-within:block hidden'>
                    <IconBase icon={"delete-outline"} size={"14px"} color={Colors.gray[400]} />
                </a>
            </div>

        </div>
    )
})
