import { INVENTORY_IMPORT_STATUS } from "core-model";
import { useDetailImportWarehousesContext } from "core-modules";
import { IQuantityCompound, ProductImportExtends } from "core-server";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { CheckBox, ImageView } from "web-components";

interface IProps {
    index: number
    item?: ProductImportExtends
}

export const ItemProductDefault = observer(({ index, item }: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const { detail } = useDetailImportWarehousesContext()

    return (
        <div className="w-full flex flex-col border-b py-1 px-3">
            <div className="flex flex-row items-start space-x-2">
                {detail.step == INVENTORY_IMPORT_STATUS.STATUS_FINISHED ?
                    <span className="w-10 text-center">{index + 1}</span>
                    : <CheckBox checked={item?.selected} disabled />
                }
                <div className="flex-[1] ">
                    <div className="flex flex-col">
                        <div className="flex flex-row space-x-[6px]">
                            {item?.image_ids && item.image_ids?.length > 0 ?
                                <ImageView id={item.image_ids[0]} className="w-16 h-9" />
                                :
                                <div className="w-16 h-9 flex justify-center items-center">
                                    <img src={"/images/logo.png"} className="object-cover" />
                                </div>
                            }
                            <div className="flex flex-col w-full text-left">
                                <span className="text-lmd font-medium text-black mb-1">{item?.name}</span>
                                <span className="text-lxs mb-[2px]">SKU: {item?.sku}</span>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="w-[131px] flex flex-col justify-center border-x items-center">
                    <span className="text-xs text-gray-500">{t("refund_expected")}</span>
                    {item?.expected_quantity?.map((el, index) => (
                        <div key={index} >
                            <span className="text-lmd font-medium text-gray-700">{el?.quantity} {el?.unit?.name}</span>
                        </div>
                    ))}
                </div>
                <div className="flex-[2] flex flex-col justify-center">
                    <span className="text-xs text-gray-500">{t("check_and_import")}</span>
                    <div className="flex flex-row">
                        <div className="flex-1">
                            {item?.real_quanity?.map((el, index) => (
                                <RealQuantity key={index} item={el} parent={item} />
                            ))}
                        </div>
                        <div className="flex-[3] bg-blue-50 min-h-[42px] px-3 pt-2">
                            <input
                                disabled
                                value={item?.quality || ""}
                                className="border-b focus:outline-none bg-transparent w-full"
                            />
                        </div>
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
export const RealQuantity = observer(({ item, }: IRealQuantityProps) => {

    return (
        <div className="flex flex-col space-y-1">
            <div className="flex flex-row space-x-1">
                <input className="text-md font-medium text-black focus-within:outline-none border-b w-10 text-center"
                    value={item.quantity}
                    disabled
                />
                <span className="text-md font-medium text-black">{item.unit?.name}</span>
            </div>
        </div>
    )
})
